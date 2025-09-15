import { Router, Request, Response } from 'express';
import { InsightModel, UpdateInsightData, InsightFilters } from '../models/Insight';
import { requireAuth } from '../middleware/auth';
import { AuthService } from '../services/AuthService';
import { db } from '../database/connection';

export function createInsightRoutes(authService: AuthService): Router {
  const router = Router();
  const insightModel = new InsightModel(db.getPool());

  // Apply authentication middleware to all routes
  router.use(requireAuth(authService));

  /**
   * GET /api/insights
   * Get user's insights with optional filtering
   */
  router.get('/', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const {
        entry_id,
        llm_provider,
        insight_type,
        tags,
        confidence_min,
        created_from,
        created_to,
        user_feedback,
        is_favorite,
        limit = 20,
        offset = 0,
        order_by = 'created_at',
        order_direction = 'desc'
      } = req.query;

      // Build filters
      const filters: Partial<InsightFilters> = {
        user_id: userId!,
        limit: parseInt(limit as string),
        offset: parseInt(offset as string),
        order_by: order_by as any,
        order_direction: order_direction as any
      };

      if (entry_id) filters.entry_id = entry_id as string;
      if (llm_provider) filters.llm_provider = llm_provider as any;
      if (insight_type) filters.insight_type = insight_type as any;
      if (tags) filters.tags = (tags as string).split(',');
      if (confidence_min) filters.confidence_min = parseFloat(confidence_min as string);
      if (created_from) filters.created_from = new Date(created_from as string);
      if (created_to) filters.created_to = new Date(created_to as string);
      if (user_feedback) filters.user_feedback = user_feedback as any;
      if (is_favorite !== undefined) filters.is_favorite = is_favorite === 'true';

      // Get insights
      const insights = await insightModel.findByUserId(userId!, filters);

      res.json({
        insights,
        pagination: {
          limit: filters.limit,
          offset: filters.offset,
          total: insights.length
        }
      });

    } catch (error) {
      console.error('Get insights error:', error);
      res.status(500).json({
        error: 'Failed to get insights',
        message: 'An error occurred while retrieving your insights'
      });
    }
  });

  /**
   * GET /api/insights/:id
   * Get a specific insight
   */
  router.get('/:id', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { id } = req.params;

      const insight = await insightModel.findById(id);
      
      if (!insight) {
        return res.status(404).json({
          error: 'Insight not found',
          message: 'The requested insight does not exist'
        });
      }

      // Check if user owns this insight
      if (insight.user_id !== userId) {
        return res.status(403).json({
          error: 'Access denied',
          message: 'You do not have permission to access this insight'
        });
      }

      res.json({
        insight
      });

    } catch (error) {
      console.error('Get insight error:', error);
      res.status(500).json({
        error: 'Failed to get insight',
        message: 'An error occurred while retrieving the insight'
      });
    }
  });

  /**
   * PUT /api/insights/:id
   * Update a specific insight (feedback, favorite status, etc.)
   */
  router.put('/:id', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { id } = req.params;
      const { user_feedback, is_favorite, tags } = req.body;

      // Check if insight exists and user owns it
      const existingInsight = await insightModel.findById(id);
      if (!existingInsight) {
        return res.status(404).json({
          error: 'Insight not found',
          message: 'The requested insight does not exist'
        });
      }

      if (existingInsight.user_id !== userId) {
        return res.status(403).json({
          error: 'Access denied',
          message: 'You do not have permission to update this insight'
        });
      }

      // Build update data
      const updateData: UpdateInsightData = {};
      if (user_feedback !== undefined) updateData.user_feedback = user_feedback;
      if (is_favorite !== undefined) updateData.is_favorite = is_favorite;
      if (tags !== undefined) updateData.tags = tags;

      // Update insight
      const updatedInsight = await insightModel.update(id, updateData);

      res.json({
        message: 'Insight updated successfully',
        insight: updatedInsight
      });

    } catch (error) {
      console.error('Update insight error:', error);
      res.status(500).json({
        error: 'Failed to update insight',
        message: 'An error occurred while updating the insight'
      });
    }
  });

  /**
   * DELETE /api/insights/:id
   * Delete a specific insight
   */
  router.delete('/:id', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { id } = req.params;

      // Check if insight exists and user owns it
      const existingInsight = await insightModel.findById(id);
      if (!existingInsight) {
        return res.status(404).json({
          error: 'Insight not found',
          message: 'The requested insight does not exist'
        });
      }

      if (existingInsight.user_id !== userId) {
        return res.status(403).json({
          error: 'Access denied',
          message: 'You do not have permission to delete this insight'
        });
      }

      // Delete insight
      await insightModel.delete(id);

      res.json({
        message: 'Insight deleted successfully'
      });

    } catch (error) {
      console.error('Delete insight error:', error);
      res.status(500).json({
        error: 'Failed to delete insight',
        message: 'An error occurred while deleting the insight'
      });
    }
  });

  /**
   * GET /api/insights/stats/overview
   * Get insight statistics for the user
   */
  router.get('/stats/overview', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { days = 30 } = req.query;

      const stats = await insightModel.getInsightStatistics(userId!, parseInt(days as string));

      res.json({
        stats,
        period_days: parseInt(days as string)
      });

    } catch (error) {
      console.error('Get insight stats error:', error);
      res.status(500).json({
        error: 'Failed to get insight statistics',
        message: 'An error occurred while retrieving insight statistics'
      });
    }
  });

  /**
   * POST /api/insights/:id/feedback
   * Submit feedback for a specific insight
   */
  router.post('/:id/feedback', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { id } = req.params;
      const { feedback } = req.body;

      if (!feedback || !['helpful', 'not_helpful', 'neutral'].includes(feedback)) {
        return res.status(400).json({
          error: 'Invalid feedback',
          message: 'Feedback must be one of: helpful, not_helpful, neutral'
        });
      }

      // Check if insight exists and user owns it
      const existingInsight = await insightModel.findById(id);
      if (!existingInsight) {
        return res.status(404).json({
          error: 'Insight not found',
          message: 'The requested insight does not exist'
        });
      }

      if (existingInsight.user_id !== userId) {
        return res.status(403).json({
          error: 'Access denied',
          message: 'You do not have permission to provide feedback for this insight'
        });
      }

      // Update insight with feedback
      const updatedInsight = await insightModel.update(id, { user_feedback: feedback });

      res.json({
        message: 'Feedback submitted successfully',
        insight: updatedInsight
      });

    } catch (error) {
      console.error('Submit feedback error:', error);
      res.status(500).json({
        error: 'Failed to submit feedback',
        message: 'An error occurred while submitting feedback'
      });
    }
  });

  /**
   * POST /api/insights/:id/favorite
   * Toggle favorite status for a specific insight
   */
  router.post('/:id/favorite', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { id } = req.params;

      // Check if insight exists and user owns it
      const existingInsight = await insightModel.findById(id);
      if (!existingInsight) {
        return res.status(404).json({
          error: 'Insight not found',
          message: 'The requested insight does not exist'
        });
      }

      if (existingInsight.user_id !== userId) {
        return res.status(403).json({
          error: 'Access denied',
          message: 'You do not have permission to modify this insight'
        });
      }

      // Toggle favorite status
      const newFavoriteStatus = !existingInsight.is_favorite;
      const updatedInsight = await insightModel.update(id, { is_favorite: newFavoriteStatus });

      res.json({
        message: `Insight ${newFavoriteStatus ? 'added to' : 'removed from'} favorites`,
        insight: updatedInsight
      });

    } catch (error) {
      console.error('Toggle favorite error:', error);
      res.status(500).json({
        error: 'Failed to toggle favorite status',
        message: 'An error occurred while updating favorite status'
      });
    }
  });

  /**
   * GET /api/insights/favorites
   * Get all favorite insights for the user
   */
  router.get('/favorites', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { limit = 20, offset = 0 } = req.query;

      const filters: Partial<InsightFilters> = {
        user_id: userId!,
        is_favorite: true,
        limit: parseInt(limit as string),
        offset: parseInt(offset as string),
        order_by: 'created_at',
        order_direction: 'desc'
      };

      const insights = await insightModel.findByUserId(userId!, filters);

      res.json({
        insights,
        pagination: {
          limit: filters.limit,
          offset: filters.offset,
          total: insights.length
        }
      });

    } catch (error) {
      console.error('Get favorites error:', error);
      res.status(500).json({
        error: 'Failed to get favorite insights',
        message: 'An error occurred while retrieving favorite insights'
      });
    }
  });

  return router;
}

