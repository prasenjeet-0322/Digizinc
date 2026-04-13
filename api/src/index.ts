import express from 'express';
import cors from 'cors';
import { GREETING } from './common';

const app = express();
const port = process.env.PORT || 5006;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('<h1>Digizinc API is running!</h1><p>Visit <a href="/api/health">/api/health</a> for status.</p>');
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: GREETING });
});

// For local development
if (process.env.NODE_ENV !== 'production') {
  app.listen(port, () => {
    console.log(`API server running at http://localhost:${port}`);
  });
}

export default app;
