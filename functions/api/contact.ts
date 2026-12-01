/**
 * Cloudflare Pages Function: /api/contact
 * Proxies contact form submissions to internal n8n Webhook, protecting credentials from frontend exposure.
 * Fully compatible with the Sales_Agent multi-agent ICP evaluation pipeline.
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
      email?: string;
      contact?: string;
      company?: string;
      request?: string;
      message?: string;
      budget?: string;
      deadline?: string;
      website?: string;
      hp_field?: string;
      website_url?: string;
      turnstileToken?: string;
      utm_source?: string;
      utm_medium?: string;
      page?: string;
      referrer?: string;
      submittedAt?: string;
    };

    const honeypot = (data.hp_field || data.website_url || '').trim();
    if (honeypot) {
      return new Response(JSON.stringify({ error: 'Submission rejected (bot guard triggered)' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const finalName = (data.name || '').trim();
    const finalEmail = (data.email || data.contact || '').trim();
    const finalRequest = (data.request || data.message || '').trim();
    const finalCompany = (data.company || '').trim();
    const finalBudget = (data.budget || '').trim();
    const finalDeadline = (data.deadline || '').trim();
    const finalWebsite = (data.website || '').trim();

    if (!finalName || !finalEmail || !finalRequest) {
      return new Response(JSON.stringify({ error: 'Missing required fields (name, email/contact, request/message)' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 1. Validate Cloudflare Turnstile strictly whenever TURNSTILE_SECRET_KEY is configured
    const turnstileSecret = (env.TURNSTILE_SECRET_KEY || '').trim();
    if (turnstileSecret && turnstileSecret !== 'your_turnstile_secret_key_here') {
      const token = (data.turnstileToken || '').trim();
      if (!token) {
        return new Response(JSON.stringify({ error: 'Missing Turnstile verification token' }), {
          status: 403,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      const verifyBody = new URLSearchParams({
        secret: turnstileSecret,
        response: token,
      });
      const clientIp = request.headers.get('CF-Connecting-IP');
      if (clientIp) {
        verifyBody.set('remoteip', clientIp);
      }

      const turnstileRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: verifyBody,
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
    // Target URL configured in Cloudflare Pages environment variables, with default fallback
    const rawWebhookUrl = (env.N8N_WEBHOOK_URL || '').replace(/^["']|["']$/g, '').trim();
    const targetWebhookUrl = rawWebhookUrl || 'https://n8n.yevdan.com/webhook/portfolio-contact';

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'User-Agent': 'CloudflarePages-ContactProxy/1.0',
    };

    const webhookSecret = (env.N8N_WEBHOOK_SECRET || '').replace(/^["']|["']$/g, '').trim();
    if (webhookSecret && webhookSecret !== 'your_secret_bearer_token_here') {
      headers['Authorization'] = `Bearer ${webhookSecret}`;
    }

    const payload = {
      source: 'yevdan.com Contact Form',
      name: finalName,
      email: finalEmail,
      contact: finalEmail,
      company: finalCompany,
      request: finalRequest,
      message: finalRequest,
      budget: finalBudget,
      deadline: finalDeadline,
      website: finalWebsite,
      hp_field: '',
      utm_source: data.utm_source || 'direct',
      utm_medium: data.utm_medium || '',
      page: data.page || '/',
      referrer: data.referrer || '',
      submittedAt: data.submittedAt || new Date().toISOString(),
    };

    let n8nResponse: Response;
    try {
      n8nResponse = await fetch(targetWebhookUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });
    } catch (fetchErr: any) {
      console.error('n8n fetch error:', fetchErr);
      return new Response(JSON.stringify({
        error: 'Upstream webhook unreachable',
        details: fetchErr?.message || 'fetch failed',
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!n8nResponse.ok) {
      const upstreamText = await n8nResponse.text().catch(() => '');
      console.error('n8n webhook error response:', n8nResponse.status, upstreamText.slice(0, 200));
      return new Response(JSON.stringify({
        error: 'Upstream webhook delivery failed',
        upstreamStatus: n8nResponse.status,
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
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
