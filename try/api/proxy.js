import fetch from 'node-fetch';

export default async function handler(req, res) {
  try {
    const targetUrl = req.query.url;
    if (!targetUrl) return res.status(400).send('Missing URL');

    // Fetch the target page
    const response = await fetch(targetUrl);
    let body = await response.text();

    // Optional: remove frame-blocking headers (handled by Vercel automatically)
    res.setHeader('Content-Type', 'text/html');

    // You can rewrite relative links here if needed
    // Example: body = body.replace(/href="\/(.*?)"/g, 'href="/api/proxy?url=' + encodeURIComponent(targetUrl) + '/$1"');

    res.status(200).send(body);
  } catch (err) {
    res.status(500).send('Proxy error: ' + err.message);
  }
}
