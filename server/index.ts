import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();
app.use(express.json());
app.use(cookieParser());

const ALLOWED_ORIGIN = 'http://localhost:5173';

app.use(
  cors({
    origin: ALLOWED_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Demo-Header'],
    // exposedHeaders: ['X-RateLimit-Remaining'],
  }),
);

app.get('/public', (req, res) => {
  res.setHeader('X-RateLimit-Remaining', '42');
  res.status(200).json({ ok: true, message: 'public ok' });
});

app.post('/login', (req, res) => {
  res.cookie('session', 'demo-session-123', {
    httpOnly: true,

    secure: false,
  });
  res.status(200).json({ ok: true, message: 'logged in, cookie set' });
});

app.get('/private', (req, res) => {
  if (req.cookies?.session === 'demo-session-123') {
    return res.json({ ok: true, message: 'private data', user: { id: 1, name: 'Demo' } });
  }
  return res.status(401).json({ ok: false, error: 'not authorized' });
});

app.delete('/need-preflight', (req, res) => {
  res.status(200).json({ ok: true, message: 'preflight passed + DELETE handled' });
});

app.listen(4000, () => {
  console.log('started on: http://localhost:4000');
});
