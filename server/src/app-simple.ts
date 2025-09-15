import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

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

// Basic auth routes for testing
app.post('/api/auth/register', (req, res) => {
  res.json({
    message: 'Registration endpoint ready',
    note: 'Database connection required for full functionality'
  });
});

app.post('/api/auth/login', (req, res) => {
  res.json({
    message: 'Login endpoint ready',
    note: 'Database connection required for full functionality'
  });
});

// Basic entries routes for testing
app.get('/api/entries', (req, res) => {
  res.json({
    message: 'Entries endpoint ready',
    entries: [],
    note: 'Database connection required for full functionality'
  });
});

app.post('/api/entries', (req, res) => {
  res.json({
    message: 'Create entry endpoint ready',
    note: 'Database connection required for full functionality'
  });
});

// Basic insights routes for testing
app.get('/api/insights', (req, res) => {
  res.json({
    message: 'Insights endpoint ready',
    insights: [],
    note: 'Database connection required for full functionality'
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
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🌙 Lunaria server running on port ${PORT}`);
  console.log(`🚀 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📡 CORS origin: ${process.env.CORS_ORIGIN || 'http://localhost:3000'}`);
});

export default app;

