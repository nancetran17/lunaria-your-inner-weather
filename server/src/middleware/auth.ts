import { Request, Response, NextFunction } from 'express';
import { AuthService, DecodedToken } from '../services/AuthService';

// Extend Express Request interface to include user data
declare global {
  namespace Express {
    interface Request {
      user?: DecodedToken;
    }
  }
}

export interface AuthMiddlewareOptions {
  required?: boolean;
  subscriptionTier?: 'free' | 'premium';
}

/**
 * Authentication middleware factory
 */
export function createAuthMiddleware(authService: AuthService) {
  return (options: AuthMiddlewareOptions = {}) => {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { required = true, subscriptionTier } = options;
        
        // Extract token from Authorization header
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
          if (required) {
            return res.status(401).json({
              error: 'Authentication required',
              message: 'Please provide a valid access token'
            });
          }
          return next();
        }

        const token = authHeader.substring(7); // Remove 'Bearer ' prefix

        // Verify token
        const decoded = await authService.verifyToken(token);
        req.user = decoded;

        // Check subscription tier if required
        if (subscriptionTier && decoded.subscriptionTier !== subscriptionTier) {
          return res.status(403).json({
            error: 'Insufficient subscription',
            message: `${subscriptionTier} subscription required`,
            currentTier: decoded.subscriptionTier
          });
        }

        next();
      } catch (error) {
        console.error('Auth middleware error:', error);
        
        if (options.required) {
          return res.status(401).json({
            error: 'Authentication failed',
            message: 'Invalid or expired token'
          });
        }
        
        next();
      }
    };
  };
}

/**
 * Middleware to require authentication
 */
export function requireAuth(authService: AuthService) {
  return createAuthMiddleware(authService)({ required: true });
}

/**
 * Middleware to require premium subscription
 */
export function requirePremium(authService: AuthService) {
  return createAuthMiddleware(authService)({ 
    required: true, 
    subscriptionTier: 'premium' 
  });
}

/**
 * Middleware for optional authentication
 */
export function optionalAuth(authService: AuthService) {
  return createAuthMiddleware(authService)({ required: false });
}

/**
 * Rate limiting middleware for authentication endpoints
 */
export function createRateLimitMiddleware() {
  const attempts = new Map<string, { count: number; resetTime: number }>();
  
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.connection.remoteAddress || 'unknown';
    const now = Date.now();
    const windowMs = 15 * 60 * 1000; // 15 minutes
    const maxAttempts = 5; // Max 5 attempts per window

    const userAttempts = attempts.get(ip);
    
    if (!userAttempts || now > userAttempts.resetTime) {
      // Reset or create new attempt record
      attempts.set(ip, { count: 1, resetTime: now + windowMs });
      return next();
    }

    if (userAttempts.count >= maxAttempts) {
      return res.status(429).json({
        error: 'Too many attempts',
        message: 'Please try again later',
        retryAfter: Math.ceil((userAttempts.resetTime - now) / 1000)
      });
    }

    // Increment attempt count
    userAttempts.count++;
    next();
  };
}

/**
 * CORS middleware for authentication endpoints
 */
export function authCorsMiddleware(req: Request, res: Response, next: NextFunction): void {
  // Set CORS headers for authentication endpoints
  res.header('Access-Control-Allow-Origin', process.env.CORS_ORIGIN || 'http://localhost:3000');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  next();
}

/**
 * Security headers middleware
 */
export function securityHeadersMiddleware(req: Request, res: Response, next: NextFunction) {
  // Prevent clickjacking
  res.header('X-Frame-Options', 'DENY');
  
  // Prevent MIME type sniffing
  res.header('X-Content-Type-Options', 'nosniff');
  
  // Enable XSS protection
  res.header('X-XSS-Protection', '1; mode=block');
  
  // Strict Transport Security (only in production)
  if (process.env.NODE_ENV === 'production') {
    res.header('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
  
  next();
}

