export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || 'https://ravichauhan.com.np'
    const corsHeaders = {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders })
    }

    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405, headers: corsHeaders })
    }

    if (request.headers.get('origin') !== allowedOrigin) {
      return new Response('Forbidden', { status: 403, headers: corsHeaders })
    }

    let payload
    try {
      payload = await request.json()
    } catch {
      return new Response('Invalid JSON', { status: 400, headers: corsHeaders })
    }

    const name = String(payload.name || '').trim().slice(0, 100)
    const email = String(payload.email || '').trim().slice(0, 254)
    const message = String(payload.message || '').trim().slice(0, 5000)

    if (!name || !email || !message) {
      return new Response('Name, email, and message are required', { status: 400, headers: corsHeaders })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response('Invalid email address', { status: 400, headers: corsHeaders })
    }

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Feedback <onboarding@resend.dev>',
        to: [env.FEEDBACK_TO_EMAIL],
        reply_to: email,
        subject: `Portfolio feedback from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    })

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text()
      console.error('Resend rejected feedback', resendResponse.status, errorText)
      return new Response('Feedback delivery failed', { status: 502, headers: corsHeaders })
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  },
}
