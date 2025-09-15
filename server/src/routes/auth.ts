import { Router, Request, Response } from 'express';
import { AuthService, RegisterData, LoginCredentials } from '../services/AuthService';
import { UserModel } from '../models';
import { createRateLimitMiddleware, authCorsMiddleware, securityHeadersMiddleware } from '../middleware/auth';

export function createAuthRoutes(): Router {
  const router = Router();
  const userModel = new UserModel(require('../database/connection').db.getPool());
  const authService = new AuthService(userModel);
  
  // Apply middleware
  router.use(authCorsMiddleware);
  router.use(securityHeadersMiddleware);
  router.use(createRateLimitMiddleware());

  /**
   * POST /auth/register
   * Register a new user
   */
  router.post('/register', async (req: Request, res: Response) => {
    try {
      const { email, password, first_name, last_name, preferences } = req.body;

      // Validate required fields
      if (!email || !password || !first_name || !last_name) {
        return res.status(400).json({
          error: 'Missing required fields',
          message: 'Email, password, first name, and last name are required'
        });
      }

      // Validate email format
      if (!authService.validateEmail(email)) {
        return res.status(400).json({
          error: 'Invalid email format',
          message: 'Please provide a valid email address'
        });
      }

      // Validate password strength
      const passwordValidation = authService.validatePasswordStrength(password);
      if (!passwordValidation.isValid) {
        return res.status(400).json({
          error: 'Weak password',
          message: 'Password does not meet security requirements',
          errors: passwordValidation.errors
        });
      }

      // Register user
      const registerData: RegisterData = {
        email: email.toLowerCase().trim(),
        password,
        first_name: first_name.trim(),
        last_name: last_name.trim(),
        preferences
      };

      const { user, tokens } = await authService.register(registerData);

      // Remove password hash from response
      const { password_hash, ...userResponse } = user as any;

      res.status(201).json({
        message: 'User registered successfully',
        user: userResponse,
        tokens
      });

    } catch (error: any) {
      console.error('Registration error:', error);
      
      if (error.message === 'User with this email already exists') {
        return res.status(409).json({
          error: 'User already exists',
          message: 'An account with this email already exists'
        });
      }

      res.status(500).json({
        error: 'Registration failed',
        message: 'An error occurred during registration'
      });
    }
  });

  /**
   * POST /auth/login
   * Login user
   */
  router.post('/login', async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;

      // Validate required fields
      if (!email || !password) {
        return res.status(400).json({
          error: 'Missing credentials',
          message: 'Email and password are required'
        });
      }

      // Login user
      const credentials: LoginCredentials = {
        email: email.toLowerCase().trim(),
        password
      };

      const { user, tokens } = await authService.login(credentials);

      // Remove password hash from response
      const { password_hash, ...userResponse } = user as any;

      res.json({
        message: 'Login successful',
        user: userResponse,
        tokens
      });

    } catch (error: any) {
      console.error('Login error:', error);
      
      if (error.message === 'Invalid email or password') {
        return res.status(401).json({
          error: 'Invalid credentials',
          message: 'Email or password is incorrect'
        });
      }

      res.status(500).json({
        error: 'Login failed',
        message: 'An error occurred during login'
      });
    }
  });

  /**
   * POST /auth/refresh
   * Refresh access token
   */
  router.post('/refresh', async (req: Request, res: Response) => {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(400).json({
          error: 'Missing refresh token',
          message: 'Refresh token is required'
        });
      }

      const tokens = await authService.refreshToken(refreshToken);

      res.json({
        message: 'Token refreshed successfully',
        tokens
      });

    } catch (error: any) {
      console.error('Token refresh error:', error);
      
      res.status(401).json({
        error: 'Token refresh failed',
        message: 'Invalid or expired refresh token'
      });
    }
  });

  /**
   * POST /auth/change-password
   * Change user password
   */
  router.post('/change-password', async (req: Request, res: Response) => {
    try {
      const { currentPassword, newPassword } = req.body;
      const userId = req.user?.userId;

      if (!userId) {
        return res.status(401).json({
          error: 'Authentication required',
          message: 'Please login to change password'
        });
      }

      if (!currentPassword || !newPassword) {
        return res.status(400).json({
          error: 'Missing required fields',
          message: 'Current password and new password are required'
        });
      }

      // Validate new password strength
      const passwordValidation = authService.validatePasswordStrength(newPassword);
      if (!passwordValidation.isValid) {
        return res.status(400).json({
          error: 'Weak password',
          message: 'New password does not meet security requirements',
          errors: passwordValidation.errors
        });
      }

      await authService.changePassword(userId, currentPassword, newPassword);

      res.json({
        message: 'Password changed successfully'
      });

    } catch (error: any) {
      console.error('Password change error:', error);
      
      if (error.message === 'Current password is incorrect') {
        return res.status(400).json({
          error: 'Invalid current password',
          message: 'The current password you entered is incorrect'
        });
      }

      res.status(500).json({
        error: 'Password change failed',
        message: 'An error occurred while changing password'
      });
    }
  });

  /**
   * POST /auth/forgot-password
   * Request password reset
   */
  router.post('/forgot-password', async (req: Request, res: Response) => {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({
          error: 'Missing email',
          message: 'Email is required'
        });
      }

      // Validate email format
      if (!authService.validateEmail(email)) {
        return res.status(400).json({
          error: 'Invalid email format',
          message: 'Please provide a valid email address'
        });
      }

      // TODO: Implement email sending logic here
      // For now, just return success message
      console.log(`Password reset requested for: ${email}`);

      res.json({
        message: 'If an account with that email exists, a password reset link has been sent'
      });

    } catch (error) {
      console.error('Forgot password error:', error);
      res.status(500).json({
        error: 'Request failed',
        message: 'An error occurred while processing your request'
      });
    }
  });

  /**
   * POST /auth/reset-password
   * Reset password with token
   */
  router.post('/reset-password', async (req: Request, res: Response) => {
    try {
      const { email, token, newPassword } = req.body;

      if (!email || !token || !newPassword) {
        return res.status(400).json({
          error: 'Missing required fields',
          message: 'Email, token, and new password are required'
        });
      }

      // Validate new password strength
      const passwordValidation = authService.validatePasswordStrength(newPassword);
      if (!passwordValidation.isValid) {
        return res.status(400).json({
          error: 'Weak password',
          message: 'New password does not meet security requirements',
          errors: passwordValidation.errors
        });
      }

      // TODO: Implement token validation logic here
      // For now, just reset the password
      await authService.resetPassword(email, newPassword);

      res.json({
        message: 'Password reset successfully'
      });

    } catch (error: any) {
      console.error('Password reset error:', error);
      
      res.status(500).json({
        error: 'Password reset failed',
        message: 'An error occurred while resetting password'
      });
    }
  });

  /**
   * GET /auth/me
   * Get current user information
   */
  router.get('/me', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;

      if (!userId) {
        return res.status(401).json({
          error: 'Authentication required',
          message: 'Please login to access this resource'
        });
      }

      const user = await userModel.findById(userId);
      if (!user) {
        return res.status(404).json({
          error: 'User not found',
          message: 'User account not found'
        });
      }

      // Remove password hash from response
      const { password_hash, ...userResponse } = user as any;

      res.json({
        user: userResponse
      });

    } catch (error) {
      console.error('Get user error:', error);
      res.status(500).json({
        error: 'Failed to get user information',
        message: 'An error occurred while retrieving user data'
      });
    }
  });

  return router;
}


