import express from "express";
import cors from "cors";
import { createGenerationProvider } from "./providers/index.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

const provider = createGenerationProvider();

app.get("/api/health", (_req, res) => {
  res.json({
    app: "MIXLAB AI",
    status: "online",
    generationMode: provider.mode,
    audioGenerationAvailable: provider.available
  });
});

app.post("/api/generations", async (req, res) => {
  const { song, vocal, arrangement, genres, coverMode, settings } = req.body ?? {};
  if (!song?.title) return res.status(400).json({ error: "song.title is required" });
  if (!provider.available) {
    return res.status(501).json({
      error: "MUSIC_PROVIDER_NOT_CONFIGURED",
      message: "No music-generation provider is configured. No audio was generated.",
      nextStep: "Evaluate and explicitly approve a provider before adding credentials."
    });
  }
  try {
    const result = await provider.generate({ song, vocal, arrangement, genres, coverMode, settings });
    res.status(202).json(result);
  } catch (error) {
    res.status(502).json({ error: "PROVIDER_ERROR", message: error.message });
  }
});

const port = Number(process.env.PORT || 8787);
app.listen(port, () => console.log(`MIXLAB API listening on http://localhost:${port}`));