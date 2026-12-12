import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json({ limit: "30kb" }));
app.use(express.static("public"));

app.post("/api/translate", async (req, res) => {
  try {
    const { text, mode, style } = req.body || {};
    if (typeof text !== "string" || !text.trim()) return res.status(400).json({error:"Teks kosong."});
    if (text.length > 5000) return res.status(400).json({error:"Teks terlalu panjang. Had maksimum 5,000 aksara."});
    if (!process.env.OPENAI_API_KEY) return res.status(503).json({error:"API belum disambungkan. Pemilik laman perlu memasukkan OPENAI_API_KEY pada fail .env di pelayan."});

    const direction = mode === "ms-id"
      ? "Terjemahkan daripada bahasa Melayu Singapura kepada bahasa Indonesia yang semula jadi."
      : "Terjemahkan daripada bahasa Indonesia kepada bahasa Melayu Singapura yang semula jadi.";
    const tone = style === "formal" ? "Gunakan gaya formal dan ejaan penuh."
      : style === "polite" ? "Gunakan gaya sopan, mesra dan semula jadi."
      : "Gunakan gaya perbualan WhatsApp Melayu Singapura yang santai tetapi tetap jelas.";

    const instructions = `Anda penterjemah khusus Melayu Singapura. ${direction} ${tone}
Utamakan penggunaan sebenar masyarakat Melayu Singapura, bukan loghat Malaysia yang dibuat-buat.
Kekalkan maksud, nama, nombor, mata wang, susunan dan nada asal sedekat mungkin.
Jangan tambah janji, fakta atau maklumat baharu. Jangan ubah kandungan selain penyesuaian bahasa.
Untuk gaya santai, perkataan seperti "tak", "nak", "dah", "je", "sekejap", "macam mana" boleh digunakan jika sesuai.
Jangan paksa slang seperti "lah", "sia" atau "korang" jika tidak semula jadi.
Keluarkan hanya hasil terjemahan tanpa penerangan atau tanda petik.`;

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {"Authorization": `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type":"application/json"},
      body: JSON.stringify({model: process.env.OPENAI_MODEL || "gpt-6.3-astra", instructions, input: text})
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({error: data.error?.message || "Perkhidmatan AI tidak dapat dihubungi."});
    const output = (data.output || []).flatMap(item => item.content || [])
      .filter(item => item.type === "output_text").map(item => item.text).join("\n").trim();
    if (!output) return res.status(502).json({error:"AI tidak memulangkan teks. Cuba lagi."});
    res.json({translation: output});
  } catch (err) {
    res.status(500).json({error:"Ralat pelayan. Cuba lagi sebentar lagi."});
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Penterjemah berjalan di port ${port}`));