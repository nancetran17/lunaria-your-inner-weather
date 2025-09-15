import { Pool } from 'pg';

export interface Subscription {
  id: string;
  user_id: string;
  stripe_subscription_id: string;
  stripe_customer_id: string;
  status: 'active' | 'cancelled' | 'past_due' | 'unpaid' | 'incomplete' | 'trialing';
  current_period_start: Date;
  current_period_end: Date;
  cancel_at_period_end: boolean;
  cancelled_at?: Date;
  trial_start?: Date;
  trial_end?: Date;
  created_at: Date;
  updated_at: Date;
  metadata: {
    plan_name?: string;
    billing_cycle?: 'monthly' | 'yearly';
    features?: string[];
  };
}

export interface CreateSubscriptionData {
  user_id: string;
  stripe_subscription_id: string;
  stripe_customer_id: string;
  status: 'active' | 'cancelled' | 'past_due' | 'unpaid' | 'incomplete' | 'trialing';
  current_period_start: Date;
  current_period_end: Date;
  cancel_at_period_end?: boolean;
  cancelled_at?: Date;
  trial_start?: Date;
  trial_end?: Date;
  metadata?: Partial<Subscription['metadata']>;
}

export interface UpdateSubscriptionData {
  status?: 'active' | 'cancelled' | 'past_due' | 'unpaid' | 'incomplete' | 'trialing';
  current_period_start?: Date;
  current_period_end?: Date;
  cancel_at_period_end?: boolean;
  cancelled_at?: Date;
  trial_start?: Date;
  trial_end?: Date;
  metadata?: Partial<Subscription['metadata']>;
}

export class SubscriptionModel {
  constructor(private db: Pool) {}

  async create(subscriptionData: CreateSubscriptionData): Promise<Subscription> {
    const query = `
      INSERT INTO subscriptions (
        user_id, stripe_subscription_id, stripe_customer_id, status,
        current_period_start, current_period_end, cancel_at_period_end,
        cancelled_at, trial_start, trial_end, metadata
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *
    `;
    
    const values = [
      subscriptionData.user_id,
      subscriptionData.stripe_subscription_id,
      subscriptionData.stripe_customer_id,
      subscriptionData.status,
      subscriptionData.current_period_start,
      subscriptionData.current_period_end,
      subscriptionData.cancel_at_period_end || false,
      subscriptionData.cancelled_at,
      subscriptionData.trial_start,
      subscriptionData.trial_end,
      JSON.stringify(subscriptionData.metadata || {})
    ];

    const result = await this.db.query(query, values);
    return this.mapRowToSubscription(result.rows[0]);
  }

  async findById(id: string): Promise<Subscription | null> {
    const query = 'SELECT * FROM subscriptions WHERE id = $1';
    const result = await this.db.query(query, [id]);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToSubscription(result.rows[0]);
  }

  async findByUserId(userId: string): Promise<Subscription | null> {
    const query = 'SELECT * FROM subscriptions WHERE user_id = $1 ORDER BY created_at DESC LIMIT 1';
    const result = await this.db.query(query, [userId]);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToSubscription(result.rows[0]);
  }

  async findByStripeSubscriptionId(stripeSubscriptionId: string): Promise<Subscription | null> {
    const query = 'SELECT * FROM subscriptions WHERE stripe_subscription_id = $1';
    const result = await this.db.query(query, [stripeSubscriptionId]);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToSubscription(result.rows[0]);
  }

  async findByStripeCustomerId(stripeCustomerId: string): Promise<Subscription[]> {
    const query = 'SELECT * FROM subscriptions WHERE stripe_customer_id = $1 ORDER BY created_at DESC';
    const result = await this.db.query(query, [stripeCustomerId]);
    return result.rows.map(row => this.mapRowToSubscription(row));
  }

  async update(id: string, subscriptionData: UpdateSubscriptionData): Promise<Subscription | null> {
    const fields = [];
    const values = [];
    let paramCount = 1;

    if (subscriptionData.status !== undefined) {
      fields.push(`status = $${paramCount++}`);
      values.push(subscriptionData.status);
    }

    if (subscriptionData.current_period_start !== undefined) {
      fields.push(`current_period_start = $${paramCount++}`);
      values.push(subscriptionData.current_period_start);
    }

    if (subscriptionData.current_period_end !== undefined) {
      fields.push(`current_period_end = $${paramCount++}`);
      values.push(subscriptionData.current_period_end);
    }

    if (subscriptionData.cancel_at_period_end !== undefined) {
      fields.push(`cancel_at_period_end = $${paramCount++}`);
      values.push(subscriptionData.cancel_at_period_end);
    }

    if (subscriptionData.cancelled_at !== undefined) {
      fields.push(`cancelled_at = $${paramCount++}`);
      values.push(subscriptionData.cancelled_at);
    }

    if (subscriptionData.trial_start !== undefined) {
      fields.push(`trial_start = $${paramCount++}`);
      values.push(subscriptionData.trial_start);
    }

    if (subscriptionData.trial_end !== undefined) {
      fields.push(`trial_end = $${paramCount++}`);
      values.push(subscriptionData.trial_end);
    }

    if (subscriptionData.metadata !== undefined) {
      fields.push(`metadata = $${paramCount++}`);
      values.push(JSON.stringify(subscriptionData.metadata));
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const query = `
      UPDATE subscriptions 
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await this.db.query(query, values);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToSubscription(result.rows[0]);
  }

  async updateByStripeSubscriptionId(
    stripeSubscriptionId: string, 
    subscriptionData: UpdateSubscriptionData
  ): Promise<Subscription | null> {
    const fields = [];
    const values = [];
    let paramCount = 1;

    if (subscriptionData.status !== undefined) {
      fields.push(`status = $${paramCount++}`);
      values.push(subscriptionData.status);
    }

    if (subscriptionData.current_period_start !== undefined) {
      fields.push(`current_period_start = $${paramCount++}`);
      values.push(subscriptionData.current_period_start);
    }

    if (subscriptionData.current_period_end !== undefined) {
      fields.push(`current_period_end = $${paramCount++}`);
      values.push(subscriptionData.current_period_end);
    }

    if (subscriptionData.cancel_at_period_end !== undefined) {
      fields.push(`cancel_at_period_end = $${paramCount++}`);
      values.push(subscriptionData.cancel_at_period_end);
    }

    if (subscriptionData.cancelled_at !== undefined) {
      fields.push(`cancelled_at = $${paramCount++}`);
      values.push(subscriptionData.cancelled_at);
    }

    if (subscriptionData.trial_start !== undefined) {
      fields.push(`trial_start = $${paramCount++}`);
      values.push(subscriptionData.trial_start);
    }

    if (subscriptionData.trial_end !== undefined) {
      fields.push(`trial_end = $${paramCount++}`);
      values.push(subscriptionData.trial_end);
    }

    if (subscriptionData.metadata !== undefined) {
      fields.push(`metadata = $${paramCount++}`);
      values.push(JSON.stringify(subscriptionData.metadata));
    }

    if (fields.length === 0) {
      return this.findByStripeSubscriptionId(stripeSubscriptionId);
    }

    fields.push(`updated_at = NOW()`);
    values.push(stripeSubscriptionId);

    const query = `
      UPDATE subscriptions 
      SET ${fields.join(', ')}
      WHERE stripe_subscription_id = $${paramCount}
      RETURNING *
    `;

    const result = await this.db.query(query, values);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToSubscription(result.rows[0]);
  }

  async delete(id: string): Promise<boolean> {
    const query = 'DELETE FROM subscriptions WHERE id = $1';
    const result = await this.db.query(query, [id]);
    return (result.rowCount || 0) > 0;
  }

  async getActiveSubscriptions(): Promise<Subscription[]> {
    const query = `
      SELECT * FROM subscriptions 
      WHERE status IN ('active', 'trialing') 
        AND current_period_end > NOW()
      ORDER BY created_at DESC
    `;
    
    const result = await this.db.query(query);
    return result.rows.map(row => this.mapRowToSubscription(row));
  }

  async getExpiredSubscriptions(): Promise<Subscription[]> {
    const query = `
      SELECT * FROM subscriptions 
      WHERE current_period_end <= NOW()
        AND status NOT IN ('cancelled', 'unpaid')
      ORDER BY current_period_end DESC
    `;
    
    const result = await this.db.query(query);
    return result.rows.map(row => this.mapRowToSubscription(row));
  }

  async getSubscriptionStatistics(): Promise<{
    total_subscriptions: number;
    active_subscriptions: number;
    cancelled_subscriptions: number;
    trial_subscriptions: number;
    revenue_by_month: Array<{ month: string; revenue: number }>;
  }> {
    const query = `
      SELECT 
        COUNT(*) as total_subscriptions,
        COUNT(CASE WHEN status = 'active' THEN 1 END) as active_subscriptions,
        COUNT(CASE WHEN status = 'cancelled' THEN 1 END) as cancelled_subscriptions,
        COUNT(CASE WHEN status = 'trialing' THEN 1 END) as trial_subscriptions
      FROM subscriptions
    `;

    const result = await this.db.query(query);
    const stats = result.rows[0];

    // Revenue by month (simplified - would need actual pricing data)
    const revenueQuery = `
      SELECT 
        DATE_TRUNC('month', created_at) as month,
        COUNT(*) * 9.99 as revenue
      FROM subscriptions 
      WHERE status = 'active'
        AND created_at >= NOW() - INTERVAL '12 months'
      GROUP BY DATE_TRUNC('month', created_at)
      ORDER BY month DESC
    `;

    const revenueResult = await this.db.query(revenueQuery);
    const revenueByMonth = revenueResult.rows.map(row => ({
      month: row.month.toISOString().substring(0, 7), // YYYY-MM format
      revenue: parseFloat(row.revenue) || 0
    }));

    return {
      total_subscriptions: parseInt(stats.total_subscriptions) || 0,
      active_subscriptions: parseInt(stats.active_subscriptions) || 0,
      cancelled_subscriptions: parseInt(stats.cancelled_subscriptions) || 0,
      trial_subscriptions: parseInt(stats.trial_subscriptions) || 0,
      revenue_by_month: revenueByMonth
    };
  }

  private mapRowToSubscription(row: any): Subscription {
    return {
      id: row.id,
      user_id: row.user_id,
      stripe_subscription_id: row.stripe_subscription_id,
      stripe_customer_id: row.stripe_customer_id,
      status: row.status,
      current_period_start: row.current_period_start,
      current_period_end: row.current_period_end,
      cancel_at_period_end: row.cancel_at_period_end,
      cancelled_at: row.cancelled_at,
      trial_start: row.trial_start,
      trial_end: row.trial_end,
      created_at: row.created_at,
      updated_at: row.updated_at,
      metadata: typeof row.metadata === 'string' ? JSON.parse(row.metadata) : row.metadata
    };
  }
}

