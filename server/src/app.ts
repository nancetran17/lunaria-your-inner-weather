import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { createAuthRoutes } from './routes/auth';
import { createEntryRoutes } from './routes/entries';
import { createInsightRoutes } from './routes/insights';
import { requireAuth, optionalAuth } from './middleware/auth';
import { AuthService } from './services/AuthService';
import { UserModel } from './models';
import { db } from './database/connection';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize services
const userModel = new UserModel(db.getPool());
const authService = new AuthService(userModel);

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'Lunaria API Server',
    version: '1.0.0'
  });
});

// API routes
app.use('/api/auth', createAuthRoutes());
app.use('/api/entries', createEntryRoutes(authService));
app.use('/api/insights', createInsightRoutes(authService));

// Protected API routes
app.get('/api/profile', requireAuth(authService), async (req, res) => {
  try {
    const userId = req.user?.userId;
    const user = await userModel.findById(userId!);
    
    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    const { password_hash, ...userResponse } = user as any;
    res.json({ user: userResponse });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({
      error: 'Failed to get profile'
    });
  }
});

// API info endpoint
app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to Lunaria API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      auth: '/api/auth',
      entries: '/api/entries',
      insights: '/api/insights',
      profile: '/api/profile'
    }
  });
});

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    path: req.originalUrl 
  });
});

app.listen(PORT, () => {
  console.log(`🌙 Lunaria server running on port ${PORT}`);
  console.log(`🚀 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📡 CORS origin: ${process.env.CORS_ORIGIN || 'http://localhost:3000'}`);
});

export default app;
