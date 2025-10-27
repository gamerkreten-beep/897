import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors());
app.use(express.json());

// Health endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'SlavkoKernel Backend' 
  });
});

// Chat endpoint
app.post('/api/chat/hybrid', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const response = await axios.post(`${process.env.OLLAMA_URL}/api/generate`, {
      model: process.env.OLLAMA_MODEL || 'Gertner/SlavkoKernel_v3',
      prompt: prompt,
      stream: false
    });

    res.json({
      success: true,
      response: response.data.response,
      model: process.env.OLLAMA_MODEL
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 SlavkoKernel server running on port ${PORT}`);
});
