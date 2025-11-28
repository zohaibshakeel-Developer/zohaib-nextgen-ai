export default async function handler(req, res) {
  try {
    const { prompt } = req.body ?? {};

    if (!prompt) {
      return res.status(400).json({ error: "Prompt missing" });
    }

    return res.status(200).json({
      success: true,
      reply: `Your prompt was: ${prompt}`
    });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
