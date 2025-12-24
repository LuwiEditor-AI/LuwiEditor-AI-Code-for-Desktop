import express from 'express';
import { processVideo } from './videoProcessor.js';

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Video processing endpoint (stub)
app.post('/api/process-video', async (req, res) => {
  const { inputPath, outputPath } = req.body;
  if (!inputPath || !outputPath) {
    return res.status(400).json({ error: 'inputPath and outputPath are required' });
  }
  try {
    const result = await processVideo(inputPath, outputPath);
    res.json({ result });
  } catch (err) {
    res.status(500).json({ error: 'Video processing failed', details: err?.message });
  }
});

app.listen(port, () => {
  console.log(`API server running on port ${port}`);
});
