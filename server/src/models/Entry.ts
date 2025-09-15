import { Pool } from 'pg';

export interface Entry {
  id: string;
  user_id: string;
  content: string;
  mood: number; // 1-10 scale
  emotions: string[]; // Array of emotion tags
  context: {
    location?: string;
    weather?: string;
    time_of_day?: 'morning' | 'afternoon' | 'evening' | 'night';
    activity?: string;
    people?: string[];
    tags?: string[];
  };
  privacy_level: 'private' | 'friends' | 'public';
  created_at: Date;
  updated_at: Date;
  ai_processed: boolean;
  word_count: number;
  reading_time_minutes: number;
}

export interface CreateEntryData {
  user_id: string;
  content: string;
  mood: number;
  emotions?: string[];
  context?: Partial<Entry['context']>;
  privacy_level?: 'private' | 'friends' | 'public';
}

export interface UpdateEntryData {
  content?: string;
  mood?: number;
  emotions?: string[];
  context?: Partial<Entry['context']>;
  privacy_level?: 'private' | 'friends' | 'public';
}

export interface EntryFilters {
  user_id: string;
  mood_min?: number;
  mood_max?: number;
  emotions?: string[];
  date_from?: Date;
  date_to?: Date;
  privacy_level?: 'private' | 'friends' | 'public';
  limit?: number;
  offset?: number;
  order_by?: 'created_at' | 'mood' | 'word_count';
  order_direction?: 'asc' | 'desc';
}

export class EntryModel {
  constructor(private db: Pool) {}

  async create(entryData: CreateEntryData): Promise<Entry> {
    const wordCount = this.countWords(entryData.content);
    const readingTime = Math.ceil(wordCount / 200); // Average reading speed: 200 words per minute

    const query = `
      INSERT INTO entries (user_id, content, mood, emotions, context, privacy_level, word_count, reading_time_minutes)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;
    
    const values = [
      entryData.user_id,
      entryData.content,
      entryData.mood,
      JSON.stringify(entryData.emotions || []),
      JSON.stringify(entryData.context || {}),
      entryData.privacy_level || 'private',
      wordCount,
      readingTime
    ];

    const result = await this.db.query(query, values);
    return this.mapRowToEntry(result.rows[0]);
  }

  async findById(id: string): Promise<Entry | null> {
    const query = 'SELECT * FROM entries WHERE id = $1';
    const result = await this.db.query(query, [id]);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToEntry(result.rows[0]);
  }

  async findByUserId(userId: string, filters?: Partial<EntryFilters>): Promise<Entry[]> {
    let query = 'SELECT * FROM entries WHERE user_id = $1';
    const values: any[] = [userId];
    let paramCount = 2;

    // Apply filters
    if (filters?.mood_min !== undefined) {
      query += ` AND mood >= $${paramCount++}`;
      values.push(filters.mood_min);
    }

    if (filters?.mood_max !== undefined) {
      query += ` AND mood <= $${paramCount++}`;
      values.push(filters.mood_max);
    }

    if (filters?.emotions && filters.emotions.length > 0) {
      query += ` AND emotions ?| $${paramCount++}`;
      values.push(filters.emotions);
    }

    if (filters?.date_from !== undefined) {
      query += ` AND created_at >= $${paramCount++}`;
      values.push(filters.date_from);
    }

    if (filters?.date_to !== undefined) {
      query += ` AND created_at <= $${paramCount++}`;
      values.push(filters.date_to);
    }

    if (filters?.privacy_level !== undefined) {
      query += ` AND privacy_level = $${paramCount++}`;
      values.push(filters.privacy_level);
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
    return result.rows.map(row => this.mapRowToEntry(row));
  }

  async update(id: string, entryData: UpdateEntryData): Promise<Entry | null> {
    const fields = [];
    const values = [];
    let paramCount = 1;

    if (entryData.content !== undefined) {
      fields.push(`content = $${paramCount++}`);
      values.push(entryData.content);
      
      // Update word count and reading time
      const wordCount = this.countWords(entryData.content);
      const readingTime = Math.ceil(wordCount / 200);
      fields.push(`word_count = $${paramCount++}`);
      values.push(wordCount);
      fields.push(`reading_time_minutes = $${paramCount++}`);
      values.push(readingTime);
    }

    if (entryData.mood !== undefined) {
      fields.push(`mood = $${paramCount++}`);
      values.push(entryData.mood);
    }

    if (entryData.emotions !== undefined) {
      fields.push(`emotions = $${paramCount++}`);
      values.push(JSON.stringify(entryData.emotions));
    }

    if (entryData.context !== undefined) {
      fields.push(`context = $${paramCount++}`);
      values.push(JSON.stringify(entryData.context));
    }

    if (entryData.privacy_level !== undefined) {
      fields.push(`privacy_level = $${paramCount++}`);
      values.push(entryData.privacy_level);
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const query = `
      UPDATE entries 
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await this.db.query(query, values);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToEntry(result.rows[0]);
  }

  async markAsProcessed(id: string): Promise<void> {
    const query = 'UPDATE entries SET ai_processed = true WHERE id = $1';
    await this.db.query(query, [id]);
  }

  async delete(id: string): Promise<boolean> {
    const query = 'DELETE FROM entries WHERE id = $1';
    const result = await this.db.query(query, [id]);
    return (result.rowCount || 0) > 0;
  }

  async getMoodStatistics(userId: string, days: number = 30): Promise<{
    average_mood: number;
    mood_trend: 'improving' | 'declining' | 'stable';
    most_common_emotions: Array<{ emotion: string; count: number }>;
    entries_count: number;
  }> {
    const query = `
      SELECT 
        AVG(mood) as average_mood,
        COUNT(*) as entries_count,
        emotions
      FROM entries 
      WHERE user_id = $1 
        AND created_at >= NOW() - INTERVAL '${days} days'
      GROUP BY emotions
      ORDER BY COUNT(*) DESC
    `;

    const result = await this.db.query(query, [userId]);
    
    if (result.rows.length === 0) {
      return {
        average_mood: 0,
        mood_trend: 'stable',
        most_common_emotions: [],
        entries_count: 0
      };
    }

    const averageMood = parseFloat(result.rows[0].average_mood) || 0;
    const entriesCount = parseInt(result.rows[0].entries_count) || 0;

    // Calculate mood trend (simplified - would need more complex logic in production)
    const moodTrendQuery = `
      SELECT AVG(mood) as recent_avg, 
             (SELECT AVG(mood) FROM entries 
              WHERE user_id = $1 AND created_at >= NOW() - INTERVAL '${Math.floor(days/2)} days') as older_avg
      FROM entries 
      WHERE user_id = $1 
        AND created_at >= NOW() - INTERVAL '${days} days'
        AND created_at < NOW() - INTERVAL '${Math.floor(days/2)} days'
    `;

    const trendResult = await this.db.query(moodTrendQuery, [userId]);
    let moodTrend: 'improving' | 'declining' | 'stable' = 'stable';
    
    if (trendResult.rows.length > 0) {
      const recentAvg = parseFloat(trendResult.rows[0].recent_avg) || 0;
      const olderAvg = parseFloat(trendResult.rows[0].older_avg) || 0;
      
      if (recentAvg > olderAvg + 0.5) {
        moodTrend = 'improving';
      } else if (recentAvg < olderAvg - 0.5) {
        moodTrend = 'declining';
      }
    }

    // Count emotions
    const emotionCounts: { [key: string]: number } = {};
    result.rows.forEach(row => {
      if (row.emotions) {
        const emotions = typeof row.emotions === 'string' ? JSON.parse(row.emotions) : row.emotions;
        emotions.forEach((emotion: string) => {
          emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
        });
      }
    });

    const mostCommonEmotions = Object.entries(emotionCounts)
      .map(([emotion, count]) => ({ emotion, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      average_mood: averageMood,
      mood_trend: moodTrend,
      most_common_emotions: mostCommonEmotions,
      entries_count: entriesCount
    };
  }

  private countWords(text: string): number {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  }

  private mapRowToEntry(row: any): Entry {
    return {
      id: row.id,
      user_id: row.user_id,
      content: row.content,
      mood: row.mood,
      emotions: typeof row.emotions === 'string' ? JSON.parse(row.emotions) : row.emotions,
      context: typeof row.context === 'string' ? JSON.parse(row.context) : row.context,
      privacy_level: row.privacy_level,
      created_at: row.created_at,
      updated_at: row.updated_at,
      ai_processed: row.ai_processed,
      word_count: row.word_count,
      reading_time_minutes: row.reading_time_minutes
    };
  }
}

