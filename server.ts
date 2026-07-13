import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { IndicTransliterator } from "@cloudrumbles/indic-transliterate";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize the offline AI4Bharat Model immediately
  console.log("Loading AI4Bharat Model...");
  const transliterator = new IndicTransliterator();
  await transliterator.initialize();
  console.log("AI4Bharat Model Initialized and Ready for Offline Translation!");

  // API Route for completely offline translation using local models
  app.post("/api/transliterate", async (req, res) => {
    try {
      const { text, lang = "ta" } = req.body;
      if (!text) {
        return res.status(400).json({ error: "Text is required" });
      }

      // Split the words and process individually through the ML model
      const words = text.split(/(\s+)/); // Preserve spaces and newlines
      const transliteratedPromises = words.map(async (word: string) => {
        // Skip translating raw spaces/newlines
        if (word.trim() === "") return word;
        
        try {
          const results = await transliterator.transliterate(word, lang);
          // Return the top prediction
          return results && results.length > 0 ? results[0] : word;
        } catch (err) {
           return word; // fallback to original word if something fails
        }
      });
      
      const results = await Promise.all(transliteratedPromises);
      const finalString = results.join('');

      return res.json({ result: finalString });
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
    }
  });

  // GET API endpoint specifically tailored to match `@ai4bharat/indic-transliterate` component structure for fetching word suggestions
  app.get("/api/xlit-api/:lang/:word", async (req, res) => {
    try {
      const { lang, word } = req.params;
      const results = await transliterator.transliterate(word, lang, 5);
      // We return the { result: [] } format which the library expects when the URL contains "xlit-api"
      return res.json({ result: results || [] });
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Support express v4/v5
    app.get(["*", "*all"], (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
