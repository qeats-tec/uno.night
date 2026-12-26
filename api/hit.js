export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false });
  }

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    return res.status(500).json({ ok: false, error: "Webhook ayarlanmamış" });
  }

  const { user, event } = req.body || {};
  const safeUser = String(user || "Bilinmeyen").slice(0, 64);
  const safeEvent = String(event || "linke tıkladı").slice(0, 120);

  try {
    const r = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: `🎯 **${safeUser}** — ${safeEvent}`
      })
    });

    if (!r.ok) {
      return res.status(502).json({ ok: false });
    }
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ ok: false });
  }
}
