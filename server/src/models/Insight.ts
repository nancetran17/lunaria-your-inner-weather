import { Pool } from 'pg';

export interface Insight {
  id: string;
  entry_id: string;
  user_id: string;
  llm_provider: 'openai' | 'anthropic' | 'google';
  llm_model: string;
  insight_type: 'reflection' | 'pattern' | 'advice' | 'question' | 'encouragement';
  content: string;
  confidence_score: number; // 0-1 scale
  tags: string[];
  created_at: Date;
  updated_at: Date;
  user_feedback?: 'helpful' | 'not_helpful' | 'neutral';
  is_favorite: boolean;
}

export interface CreateInsightData {
  entry_id: string;
  user_id: string;
  llm_provider: 'openai' | 'anthropic' | 'google';
  llm_model: string;
  insight_type: 'reflection' | 'pattern' | 'advice' | 'question' | 'encouragement';
  content: string;
  confidence_score: number;
  tags?: string[];
}

export interface UpdateInsightData {
  content?: string;
  confidence_score?: number;
  tags?: string[];
  user_feedback?: 'helpful' | 'not_helpful' | 'neutral';
  is_favorite?: boolean;
}

export interface InsightFilters {
  user_id: string;
  entry_id?: string;
  llm_provider?: 'openai' | 'anthropic' | 'google';
  insight_type?: 'reflection' | 'pattern' | 'advice' | 'question' | 'encouragement';
  tags?: string[];
  confidence_min?: number;
  created_from?: Date;
  created_to?: Date;
  user_feedback?: 'helpful' | 'not_helpful' | 'neutral';
  is_favorite?: boolean;
  limit?: number;
  offset?: number;
  order_by?: 'created_at' | 'confidence_score' | 'insight_type';
  order_direction?: 'asc' | 'desc';
}

export class InsightModel {
  constructor(private db: Pool) {}

  async create(insightData: CreateInsightData): Promise<Insight> {
    const query = `
      INSERT INTO insights (entry_id, user_id, llm_provider, llm_model, insight_type, content, confidence_score, tags)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;
    
    const values = [
      insightData.entry_id,
      insightData.user_id,
      insightData.llm_provider,
      insightData.llm_model,
      insightData.insight_type,
      insightData.content,
      insightData.confidence_score,
      JSON.stringify(insightData.tags || [])
    ];

    const result = await this.db.query(query, values);
    return this.mapRowToInsight(result.rows[0]);
  }

  async findById(id: string): Promise<Insight | null> {
    const query = 'SELECT * FROM insights WHERE id = $1';
    const result = await this.db.query(query, [id]);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToInsight(result.rows[0]);
  }

  async findByEntryId(entryId: string): Promise<Insight[]> {
    const query = 'SELECT * FROM insights WHERE entry_id = $1 ORDER BY created_at DESC';
    const result = await this.db.query(query, [entryId]);
    return result.rows.map(row => this.mapRowToInsight(row));
  }

  async findByUserId(userId: string, filters?: Partial<InsightFilters>): Promise<Insight[]> {
    let query = 'SELECT * FROM insights WHERE user_id = $1';
    const values: any[] = [userId];
    let paramCount = 2;

    // Apply filters
    if (filters?.entry_id !== undefined) {
      query += ` AND entry_id = $${paramCount++}`;
      values.push(filters.entry_id);
    }

    if (filters?.llm_provider !== undefined) {
      query += ` AND llm_provider = $${paramCount++}`;
      values.push(filters.llm_provider);
    }

    if (filters?.insight_type !== undefined) {
      query += ` AND insight_type = $${paramCount++}`;
      values.push(filters.insight_type);
    }

    if (filters?.tags && filters.tags.length > 0) {
      query += ` AND tags ?| $${paramCount++}`;
      values.push(filters.tags);
    }

    if (filters?.confidence_min !== undefined) {
      query += ` AND confidence_score >= $${paramCount++}`;
      values.push(filters.confidence_min);
    }

    if (filters?.created_from !== undefined) {
      query += ` AND created_at >= $${paramCount++}`;
      values.push(filters.created_from);
    }

    if (filters?.created_to !== undefined) {
      query += ` AND created_at <= $${paramCount++}`;
      values.push(filters.created_to);
    }

    if (filters?.user_feedback !== undefined) {
      query += ` AND user_feedback = $${paramCount++}`;
      values.push(filters.user_feedback);
    }

    if (filters?.is_favorite !== undefined) {
      query += ` AND is_favorite = $${paramCount++}`;
      values.push(filters.is_favorite);
    }

    // Ordering
    const orderBy = filters?.order_by || 'created_at';
    const orderDirection = filters?.order_direction || 'desc';
    query += ` ORDER BY ${orderBy} ${orderDirection}`;

    // Pagination
    if (filters?.limit !== undefined) {
      query += ` LIMIT $${paramCount++}`;
      values.push(filters.limit);
    }

    if (filters?.offset !== undefined) {
      query += ` OFFSET $${paramCount++}`;
      values.push(filters.offset);
    }

    const result = await this.db.query(query, values);
    return result.rows.map(row => this.mapRowToInsight(row));
  }

  async update(id: string, insightData: UpdateInsightData): Promise<Insight | null> {
    const fields = [];
    const values = [];
    let paramCount = 1;

    if (insightData.content !== undefined) {
      fields.push(`content = $${paramCount++}`);
      values.push(insightData.content);
    }

    if (insightData.confidence_score !== undefined) {
      fields.push(`confidence_score = $${paramCount++}`);
      values.push(insightData.confidence_score);
    }

    if (insightData.tags !== undefined) {
      fields.push(`tags = $${paramCount++}`);
      values.push(JSON.stringify(insightData.tags));
    }

    if (insightData.user_feedback !== undefined) {
      fields.push(`user_feedback = $${paramCount++}`);
      values.push(insightData.user_feedback);
    }

    if (insightData.is_favorite !== undefined) {
      fields.push(`is_favorite = $${paramCount++}`);
      values.push(insightData.is_favorite);
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const query = `
      UPDATE insights 
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await this.db.query(query, values);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToInsight(result.rows[0]);
  }

  async delete(id: string): Promise<boolean> {
    const query = 'DELETE FROM insights WHERE id = $1';
    const result = await this.db.query(query, [id]);
    return (result.rowCount || 0) > 0;
  }

  async getInsightStatistics(userId: string, days: number = 30): Promise<{
    total_insights: number;
    insights_by_type: Array<{ type: string; count: number }>;
    insights_by_provider: Array<{ provider: string; count: number }>;
    average_confidence: number;
    feedback_summary: {
      helpful: number;
      not_helpful: number;
      neutral: number;
      no_feedback: number;
    };
    favorite_count: number;
  }> {
    const query = `
      SELECT 
        COUNT(*) as total_insights,
        insight_type,
        llm_provider,
        AVG(confidence_score) as avg_confidence,
        user_feedback,
        is_favorite
      FROM insights 
      WHERE user_id = $1 
        AND created_at >= NOW() - INTERVAL '${days} days'
      GROUP BY insight_type, llm_provider, user_feedback, is_favorite
    `;

    const result = await this.db.query(query, [userId]);

    let totalInsights = 0;
    const insightsByType: { [key: string]: number } = {};
    const insightsByProvider: { [key: string]: number } = {};
    let totalConfidence = 0;
    let confidenceCount = 0;
    const feedbackSummary = {
      helpful: 0,
      not_helpful: 0,
      neutral: 0,
      no_feedback: 0
    };
    let favoriteCount = 0;

    result.rows.forEach(row => {
      const count = parseInt(row.total_insights) || 0;
      totalInsights += count;

      // Count by type
      if (row.insight_type) {
        insightsByType[row.insight_type] = (insightsByType[row.insight_type] || 0) + count;
      }

      // Count by provider
      if (row.llm_provider) {
        insightsByProvider[row.llm_provider] = (insightsByProvider[row.llm_provider] || 0) + count;
      }

      // Average confidence
      if (row.avg_confidence) {
        totalConfidence += parseFloat(row.avg_confidence) * count;
        confidenceCount += count;
      }

      // Feedback summary
      if (row.user_feedback) {
        feedbackSummary[row.user_feedback as keyof typeof feedbackSummary] += count;
      } else {
        feedbackSummary.no_feedback += count;
      }

      // Favorites
      if (row.is_favorite) {
        favoriteCount += count;
      }
    });

    const insightsByTypeArray = Object.entries(insightsByType)
      .map(([type, count]) => ({ type, count }))
      .sort((a, b) => b.count - a.count);

    const insightsByProviderArray = Object.entries(insightsByProvider)
      .map(([provider, count]) => ({ provider, count }))
      .sort((a, b) => b.count - a.count);

    return {
      total_insights: totalInsights,
      insights_by_type: insightsByTypeArray,
      insights_by_provider: insightsByProviderArray,
      average_confidence: confidenceCount > 0 ? totalConfidence / confidenceCount : 0,
      feedback_summary: feedbackSummary,
      favorite_count: favoriteCount
    };
  }

  private mapRowToInsight(row: any): Insight {
    return {
      id: row.id,
      entry_id: row.entry_id,
      user_id: row.user_id,
      llm_provider: row.llm_provider,
      llm_model: row.llm_model,
      insight_type: row.insight_type,
      content: row.content,
      confidence_score: row.confidence_score,
      tags: typeof row.tags === 'string' ? JSON.parse(row.tags) : row.tags,
      created_at: row.created_at,
      updated_at: row.updated_at,
      user_feedback: row.user_feedback,
      is_favorite: row.is_favorite
    };
  }
}

