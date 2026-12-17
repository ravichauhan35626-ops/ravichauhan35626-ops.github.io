# Cloudflare feedback worker setup

The portfolio form sends `POST /api/feedback` to a Cloudflare Worker. The Worker sends the message with Resend and keeps the API key out of the website.

1. Create a Resend account and add an API key.
2. In Cloudflare, create a Worker in the `ravichauhan.com.np` zone.
3. Paste `cloudflare-worker/feedback-worker.js` into the Worker editor.
4. Add these Worker secrets:
   - `RESEND_API_KEY`: the Resend API key
   - `FEEDBACK_TO_EMAIL`: `ravichauhan35626@gmail.com`
5. Add an environment variable:
   - `ALLOWED_ORIGIN`: `https://ravichauhan.com.np`
6. Add a Worker route:
   - Route: `ravichauhan.com.np/api/feedback`
   - Worker: the Worker created above
