import { Router, Request, Response } from 'express';
import { EntryModel, CreateEntryData, UpdateEntryData, EntryFilters } from '../models/Entry';
import { InsightModel, CreateInsightData } from '../models/Insight';
import { AIService, InsightRequest } from '../services/AIService';
import { requireAuth } from '../middleware/auth';
import { AuthService } from '../services/AuthService';
import { db } from '../database/connection';

export function createEntryRoutes(authService: AuthService): Router {
  const router = Router();
  const entryModel = new EntryModel(db.getPool());
  const insightModel = new InsightModel(db.getPool());
  const aiService = new AIService();

  // Apply authentication middleware to all routes
  router.use(requireAuth(authService));

  /**
   * POST /api/entries
   * Create a new journal entry
   */
  router.post('/', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { content, mood, emotions, context, privacy_level } = req.body;

      // Validate required fields
      if (!content || !mood) {
        return res.status(400).json({
          error: 'Missing required fields',
          message: 'Content and mood are required'
        });
      }

      // Validate mood range
      if (mood < 1 || mood > 10) {
        return res.status(400).json({
          error: 'Invalid mood value',
          message: 'Mood must be between 1 and 10'
        });
      }

      // Create entry data
      const entryData: CreateEntryData = {
        user_id: userId!,
        content: content.trim(),
        mood: parseInt(mood),
        emotions: emotions || [],
        context: context || {},
        privacy_level: privacy_level || 'private'
      };

      // Create entry
      const entry = await entryModel.create(entryData);

      // Mark entry as processed (AI insight will be generated separately)
      await entryModel.markAsProcessed(entry.id);

      res.status(201).json({
        message: 'Entry created successfully',
        entry
      });

    } catch (error) {
      console.error('Create entry error:', error);
      res.status(500).json({
        error: 'Failed to create entry',
        message: 'An error occurred while creating your entry'
      });
    }
  });

  /**
   * GET /api/entries
   * Get user's journal entries with optional filtering
   */
  router.get('/', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const {
        mood_min,
        mood_max,
        emotions,
        date_from,
        date_to,
        privacy_level,
        limit = 20,
        offset = 0,
        order_by = 'created_at',
        order_direction = 'desc'
      } = req.query;

      // Build filters
      const filters: Partial<EntryFilters> = {
        user_id: userId!,
        limit: parseInt(limit as string),
        offset: parseInt(offset as string),
        order_by: order_by as any,
        order_direction: order_direction as any
      };

      if (mood_min) filters.mood_min = parseInt(mood_min as string);
      if (mood_max) filters.mood_max = parseInt(mood_max as string);
      if (emotions) filters.emotions = (emotions as string).split(',');
      if (date_from) filters.date_from = new Date(date_from as string);
      if (date_to) filters.date_to = new Date(date_to as string);
      if (privacy_level) filters.privacy_level = privacy_level as any;

      // Get entries
      const entries = await entryModel.findByUserId(userId!, filters);

      res.json({
        entries,
        pagination: {
          limit: filters.limit,
          offset: filters.offset,
          total: entries.length
        }
      });

    } catch (error) {
      console.error('Get entries error:', error);
      res.status(500).json({
        error: 'Failed to get entries',
        message: 'An error occurred while retrieving your entries'
      });
    }
  });

  /**
   * GET /api/entries/:id
   * Get a specific journal entry
   */
  router.get('/:id', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({
          error: 'Missing entry ID',
          message: 'Entry ID is required'
        });
      }

      const entry = await entryModel.findById(id);
      
      if (!entry) {
        return res.status(404).json({
          error: 'Entry not found',
          message: 'The requested entry does not exist'
        });
      }

      // Check if user owns this entry
      if (entry.user_id !== userId) {
        return res.status(403).json({
          error: 'Access denied',
          message: 'You do not have permission to access this entry'
        });
      }

      // Get insights for this entry
      const insights = await insightModel.findByEntryId(id);

      res.json({
        entry,
        insights
      });

    } catch (error) {
      console.error('Get entry error:', error);
      res.status(500).json({
        error: 'Failed to get entry',
        message: 'An error occurred while retrieving the entry'
      });
    }
  });

  /**
   * PUT /api/entries/:id
   * Update a journal entry
   */
  router.put('/:id', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { id } = req.params;
      const { content, mood, emotions, context, privacy_level } = req.body;

      // Check if entry exists and user owns it
      const existingEntry = await entryModel.findById(id);
      if (!existingEntry) {
        return res.status(404).json({
          error: 'Entry not found',
          message: 'The requested entry does not exist'
        });
      }

      if (existingEntry.user_id !== userId) {
        return res.status(403).json({
          error: 'Access denied',
          message: 'You do not have permission to update this entry'
        });
      }

      // Build update data
      const updateData: UpdateEntryData = {};
      if (content !== undefined) updateData.content = content.trim();
      if (mood !== undefined) updateData.mood = parseInt(mood);
      if (emotions !== undefined) updateData.emotions = emotions;
      if (context !== undefined) updateData.context = context;
      if (privacy_level !== undefined) updateData.privacy_level = privacy_level;

      // Update entry
      const updatedEntry = await entryModel.update(id, updateData);

      res.json({
        message: 'Entry updated successfully',
        entry: updatedEntry
      });

    } catch (error) {
      console.error('Update entry error:', error);
      res.status(500).json({
        error: 'Failed to update entry',
        message: 'An error occurred while updating the entry'
      });
    }
  });

  /**
   * DELETE /api/entries/:id
   * Delete a journal entry
   */
  router.delete('/:id', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { id } = req.params;

      // Check if entry exists and user owns it
      const existingEntry = await entryModel.findById(id);
      if (!existingEntry) {
        return res.status(404).json({
          error: 'Entry not found',
          message: 'The requested entry does not exist'
        });
      }

      if (existingEntry.user_id !== userId) {
        return res.status(403).json({
          error: 'Access denied',
          message: 'You do not have permission to delete this entry'
        });
      }

      // Delete entry (cascade will delete associated insights)
      await entryModel.delete(id);

      res.json({
        message: 'Entry deleted successfully'
      });

    } catch (error) {
      console.error('Delete entry error:', error);
      res.status(500).json({
        error: 'Failed to delete entry',
        message: 'An error occurred while deleting the entry'
      });
    }
  });

  /**
   * GET /api/entries/stats/mood
   * Get mood statistics for the user
   */
  router.get('/stats/mood', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { days = 30 } = req.query;

      const stats = await entryModel.getMoodStatistics(userId!, parseInt(days as string));

      res.json({
        stats,
        period_days: parseInt(days as string)
      });

    } catch (error) {
      console.error('Get mood stats error:', error);
      res.status(500).json({
        error: 'Failed to get mood statistics',
        message: 'An error occurred while retrieving mood statistics'
      });
    }
  });

  /**
   * POST /api/entries/:id/generate-insight
   * Generate AI insight for a specific entry
   */
  router.post('/:id/generate-insight', async (req: Request, res: Response) => {
    try {
      const userId = req.user?.userId;
      const { id } = req.params;
      const { insight_type = 'reflection', llm_provider = 'openai' } = req.body;

      // Check if entry exists and user owns it
      const entry = await entryModel.findById(id);
      if (!entry) {
        return res.status(404).json({
          error: 'Entry not found',
          message: 'The requested entry does not exist'
        });
      }

      if (entry.user_id !== userId) {
        return res.status(403).json({
          error: 'Access denied',
          message: 'You do not have permission to generate insights for this entry'
        });
      }

      // Get available AI providers
      const availableProviders = aiService.getAvailableProviders();
      const provider = availableProviders.find(p => p.name === llm_provider);
      
      if (!provider) {
        return res.status(400).json({
          error: 'Invalid AI provider',
          message: `Provider '${llm_provider}' is not available`,
          available_providers: availableProviders.map(p => p.name)
        });
      }

      // Build insight request
      const insightRequest: InsightRequest = {
        entryContent: entry.content,
        mood: entry.mood,
        emotions: entry.emotions,
        context: entry.context,
        insightType: insight_type,
        userPreferences: {
          ai_personality: 'sage', // TODO: Get from user preferences
          theme: 'cosmic'
        }
      };

      // Generate insight
      const insightResponse = await aiService.generateInsight(insightRequest, provider);

      // Save insight to database
      const insightData: CreateInsightData = {
        entry_id: id,
        user_id: userId!,
        llm_provider: provider.name,
        llm_model: provider.model,
        insight_type: insight_type,
        content: insightResponse.content,
        confidence_score: insightResponse.confidence_score,
        tags: insightResponse.tags
      };

      const insight = await insightModel.create(insightData);

      res.status(201).json({
        message: 'Insight generated successfully',
        insight
      });

    } catch (error) {
      console.error('Generate insight error:', error);
      res.status(500).json({
        error: 'Failed to generate insight',
        message: 'An error occurred while generating the AI insight'
      });
    }
  });

  return router;
}
