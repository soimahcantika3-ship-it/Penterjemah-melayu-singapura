export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { text, source, target, style } = req.body;

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: "API key belum dipasang" });
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: `Terjemahkan teks berikut dari ${source} ke ${target}. Gaya bahasa: ${style || "percakapan alami"}. Gunakan bahasa yang benar-benar alami dan jangan beri penjelasan. Teks: ${text}`
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Terjadi kesalahan API"
      });
    }

    const translated = data.output
      ?.flatMap(item => item.content || [])
      .find(item => item.type === "output_text")?.text || "";

    return res.status(200).json({ translation: translated });

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
