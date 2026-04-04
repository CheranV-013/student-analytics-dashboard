import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { Server } from 'socket.io';
import { connectDb } from './config/db.js';
import siteRoutes from './routes/siteRoutes.js';
import visitRoutes from './routes/visitRoutes.js';
import trackRoutes from './routes/trackRoutes.js';
import { initMailer } from './services/notificationService.js';

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_ORIGIN || '*',
    methods: ['GET', 'POST']
  }
});
app.set('io', io);

app.use(helmet());
app.use(express.json({ limit: '200kb' }));
app.use(morgan('dev'));

const dashboardCors = cors({
  origin: process.env.FRONTEND_ORIGIN || '*',
  credentials: true
});

const trackCors = cors({ origin: '*' });

const trackLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/sites', dashboardCors, siteRoutes);
app.use('/api/visits', dashboardCors, visitRoutes);
app.use('/api/track', trackCors, trackLimiter, trackRoutes);

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Server error' });
});

io.on('connection', (socket) => {
  socket.emit('connected', { status: 'ok' });
});

const PORT = process.env.PORT || 4000;

async function start() {
  await connectDb(process.env.MONGO_URI);
  initMailer({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  });

  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start();
