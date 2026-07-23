import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const app = express();
app.use(express.json());

// Initialize Gemini API client lazily
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('GEMINI_API_KEY environment variable is required.');
    }
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

// API endpoint for AI Math Assistant
app.post('/api/ai-math', async (req, res) => {
  try {
    const { prompt, expression, mode } = req.body;
    if (!prompt && !expression) {
      return res.status(400).json({ error: 'Please provide a prompt or math expression.' });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are an expert AI Mathematics Assistant and Step-by-Step Solver embedded in Aetheria Math Studio.
When given a mathematical expression or question:
1. Provide a clear, accurate, and easy-to-follow step-by-step solution.
2. Formulate mathematical formulas cleanly with clean formatting.
3. Explain the underlying mathematical concepts, real-world applications, or properties.
4. Keep output well-structured using markdown.`;

    let userPrompt = prompt || '';
    if (expression) {
      if (mode === 'explain') {
        userPrompt = `Explain step-by-step how to solve or simplify the mathematical expression: "${expression}". Show all steps, properties used, and the final evaluated result.`;
      } else {
        userPrompt = `Solve and explain this expression step-by-step: "${expression}". ${prompt ? `User question: ${prompt}` : ''}`;
      }
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.2,
      },
    });

    return res.json({ result: response.text });
  } catch (err: unknown) {
    console.error('Gemini API Error:', err);
    const msg = err instanceof Error ? err.message : 'Failed to generate AI response';
    return res.status(500).json({ error: msg });
  }
});

const PORT = 3000;

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
