/**
 * Cloudflare Pages Function: /api/contact
 * Proxies contact form submissions to internal n8n Webhook, protecting credentials from frontend exposure.
 */

interface Env {
  N8N_WEBHOOK_URL?: string;
  N8N_WEBHOOK_SECRET?: string;
  TURNSTILE_SECRET_KEY?: string;
}

export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  try {
    const data = await request.json() as {
      name?: string;
      contact?: string;
      message?: string;
      turnstileToken?: string;
      utm_source?: string;
      utm_medium?: string;
      page?: string;
      referrer?: string;
    };

    if (!data.name || !data.contact || !data.message) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 1. Validate Cloudflare Turnstile if token is provided and secret is configured
    if (env.TURNSTILE_SECRET_KEY && data.turnstileToken) {
      const turnstileRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET_KEY,
          response: data.turnstileToken,
        }),
      });

      const outcome = await turnstileRes.json() as { success: boolean };
      if (!outcome.success) {
        return new Response(JSON.stringify({ error: 'Turnstile verification failed (bot detected)' }), {
          status: 403,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    }

    // 2. Forward payload to internal n8n webhook
    // Fallback URL if env is not configured yet
    const targetWebhookUrl = env.N8N_WEBHOOK_URL || 'https://n8n.yevdan.com/webhook/portfolio-contact';

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'User-Agent': 'CloudflarePages-ContactProxy/1.0',
    };

    if (env.N8N_WEBHOOK_SECRET) {
      headers['Authorization'] = `Bearer ${env.N8N_WEBHOOK_SECRET}`;
    }

    const n8nResponse = await fetch(targetWebhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        source: 'yevdan.com Contact Form',
        name: data.name.trim(),
        contact: data.contact.trim(),
        message: data.message.trim(),
        utm_source: data.utm_source || 'direct',
        utm_medium: data.utm_medium || '',
        page: data.page || '/',
        referrer: data.referrer || '',
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!n8nResponse.ok) {
      console.error('n8n webhook error response:', n8nResponse.status);
    }

    return new Response(JSON.stringify({ success: true, message: 'Message forwarded to n8n' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    console.error('Contact function error:', err);
    return new Response(JSON.stringify({ error: 'Internal server error', details: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
