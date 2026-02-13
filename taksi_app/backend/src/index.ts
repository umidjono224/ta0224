import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { Server } from 'socket.io';
import http from 'http';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import winston from 'winston';

// Routelar
import authRoutes from './routes/auth.js';
import buyurtmaRoutes from './routes/buyurtma.js';
import haydovchiRoutes from './routes/haydovchi.js';
import adminRoutes from './routes/admin.js';
import smsRoutes from './routes/sms.js';

// Socket handlers
import setupSocketHandlers from './socket/handlers.js';

// Middleware
import { errorHandler } from './middleware/errorHandler.js';
import { requestLogger } from './middleware/requestLogger.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const prisma = new PrismaClient();

// Logger sozlamasi
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});

// Socket.io sozlamasi
const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN?.split(',') || '*',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(requestLogger(logger));

// Database global o'z
app.use((req, res, next) => {
  req.prisma = prisma;
  req.logger = logger;
  next();
});

// Socket.io global o'z
app.use((req, res, next) => {
  req.io = io;
  next();
});

// ==================== API ROUTES ====================

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Auth endpoints
app.use('/api/auth', authRoutes);

// Buyurtma endpoints
app.use('/api/buyurtma', buyurtmaRoutes);

// Haydovchi endpoints
app.use('/api/haydovchi', haydovchiRoutes);

// Admin endpoints
app.use('/api/admin', adminRoutes);

// SMS endpoints (offline rejim)
app.use('/api/sms', smsRoutes);

// ==================== SOCKET HANDLERS ====================
setupSocketHandlers(io, prisma, logger);

// ==================== ERROR HANDLING ====================
app.use(errorHandler(logger));

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    xato: 'Sahifa topilmadi',
    path: req.path
  });
});

// ==================== SERVER START ====================
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  logger.info(`🚕 TAKSI Backend ${PORT} portda ishga tushdi`);
  console.log(`✅ Server: http://localhost:${PORT}`);
  console.log(`📊 Socket.io: ws://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM signali olindi. Server shutting down...');
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
});

process.on('SIGINT', async () => {
  logger.info('SIGINT signali olindi. Server shutting down...');
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
});

export { app, server, io, prisma, logger };
