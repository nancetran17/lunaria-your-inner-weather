import { Pool } from 'pg';

export interface User {
  id: string;
  email: string;
  password_hash: string;
  first_name: string;
  last_name: string;
  subscription_tier: 'free' | 'premium';
  subscription_status: 'active' | 'cancelled' | 'expired';
  subscription_end_date?: Date;
  stripe_customer_id?: string;
  created_at: Date;
  updated_at: Date;
  last_login_at?: Date;
  preferences: {
    theme: 'cosmic' | 'minimal' | 'dark';
    notifications: boolean;
    ai_personality: 'sage' | 'companion' | 'analyst';
    privacy_level: 'private' | 'friends' | 'public';
  };
}

export interface CreateUserData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  preferences?: Partial<User['preferences']>;
}

export interface UpdateUserData {
  first_name?: string;
  last_name?: string;
  preferences?: Partial<User['preferences']>;
}

export class UserModel {
  constructor(private db: Pool) {}

  async create(userData: CreateUserData): Promise<User> {
    const query = `
      INSERT INTO users (email, password_hash, first_name, last_name, preferences)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    
    const values = [
      userData.email,
      userData.password, // This should be hashed before calling this method
      userData.first_name,
      userData.last_name,
      JSON.stringify(userData.preferences || {})
    ];

    const result = await this.db.query(query, values);
    return this.mapRowToUser(result.rows[0]);
  }

  async findById(id: string): Promise<User | null> {
    const query = 'SELECT * FROM users WHERE id = $1';
    const result = await this.db.query(query, [id]);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToUser(result.rows[0]);
  }

  async findByEmail(email: string): Promise<User | null> {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await this.db.query(query, [email]);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToUser(result.rows[0]);
  }

  async update(id: string, userData: UpdateUserData): Promise<User | null> {
    const fields = [];
    const values = [];
    let paramCount = 1;

    if (userData.first_name !== undefined) {
      fields.push(`first_name = $${paramCount++}`);
      values.push(userData.first_name);
    }

    if (userData.last_name !== undefined) {
      fields.push(`last_name = $${paramCount++}`);
      values.push(userData.last_name);
    }

    if (userData.preferences !== undefined) {
      fields.push(`preferences = $${paramCount++}`);
      values.push(JSON.stringify(userData.preferences));
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const query = `
      UPDATE users 
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await this.db.query(query, values);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToUser(result.rows[0]);
  }

  async updateLastLogin(id: string): Promise<void> {
    const query = 'UPDATE users SET last_login_at = NOW() WHERE id = $1';
    await this.db.query(query, [id]);
  }

  async updateSubscription(
    id: string, 
    tier: 'free' | 'premium', 
    status: 'active' | 'cancelled' | 'expired',
    endDate?: Date,
    stripeCustomerId?: string
  ): Promise<User | null> {
    const query = `
      UPDATE users 
      SET subscription_tier = $1, 
          subscription_status = $2, 
          subscription_end_date = $3,
          stripe_customer_id = $4,
          updated_at = NOW()
      WHERE id = $5
      RETURNING *
    `;

    const result = await this.db.query(query, [tier, status, endDate, stripeCustomerId, id]);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToUser(result.rows[0]);
  }

  async delete(id: string): Promise<boolean> {
    const query = 'DELETE FROM users WHERE id = $1';
    const result = await this.db.query(query, [id]);
    return (result.rowCount || 0) > 0;
  }

  private mapRowToUser(row: any): User {
    return {
      id: row.id,
      email: row.email,
      password_hash: row.password_hash,
      first_name: row.first_name,
      last_name: row.last_name,
      subscription_tier: row.subscription_tier,
      subscription_status: row.subscription_status,
      subscription_end_date: row.subscription_end_date,
      stripe_customer_id: row.stripe_customer_id,
      created_at: row.created_at,
      updated_at: row.updated_at,
      last_login_at: row.last_login_at,
      preferences: typeof row.preferences === 'string' 
        ? JSON.parse(row.preferences) 
        : row.preferences
    };
  }
}

