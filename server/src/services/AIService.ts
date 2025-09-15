import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { GoogleGenerativeAI } from '@google/generative-ai';

export interface AIProvider {
  name: 'openai' | 'anthropic' | 'google';
  model: string;
  apiKey: string;
}

export interface InsightRequest {
  entryContent: string;
  mood: number;
  emotions: string[];
  context?: any;
  insightType: 'reflection' | 'pattern' | 'advice' | 'question' | 'encouragement';
  userPreferences?: {
    ai_personality: 'sage' | 'companion' | 'analyst';
    theme: 'cosmic' | 'minimal' | 'dark';
  };
}

export interface InsightResponse {
  content: string;
  confidence_score: number;
  tags: string[];
  provider: string;
  model: string;
}

export class AIService {
  private openai: OpenAI | null = null;
  private anthropic: Anthropic | null = null;
  private google: GoogleGenerativeAI | null = null;

  constructor() {
    this.initializeProviders();
  }

  private initializeProviders(): void {
    // Initialize OpenAI
    if (process.env.OPENAI_API_KEY) {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY
      });
    }

    // Initialize Anthropic
    if (process.env.ANTHROPIC_API_KEY) {
      this.anthropic = new Anthropic({
        apiKey: process.env.ANTHROPIC_API_KEY
      });
    }

    // Initialize Google Gemini
    if (process.env.GOOGLE_API_KEY) {
      this.google = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    }
  }

  /**
   * Generate insight using the specified provider
   */
  async generateInsight(
    request: InsightRequest, 
    provider: AIProvider
  ): Promise<InsightResponse> {
    try {
      switch (provider.name) {
        case 'openai':
          return await this.generateWithOpenAI(request, provider);
        case 'anthropic':
          return await this.generateWithAnthropic(request, provider);
        case 'google':
          return await this.generateWithGoogle(request, provider);
        default:
          throw new Error(`Unsupported AI provider: ${provider.name}`);
      }
    } catch (error) {
      console.error(`Error generating insight with ${provider.name}:`, error);
      throw error;
    }
  }

  /**
   * Generate insight using OpenAI
   */
  private async generateWithOpenAI(
    request: InsightRequest, 
    provider: AIProvider
  ): Promise<InsightResponse> {
    if (!this.openai) {
      throw new Error('OpenAI client not initialized');
    }

    const systemPrompt = this.buildSystemPrompt(request);
    const userPrompt = this.buildUserPrompt(request);

    const completion = await this.openai.chat.completions.create({
      model: provider.model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 500
    });

    const content = completion.choices[0]?.message?.content || '';
    const confidence_score = this.calculateConfidenceScore(content, request);
    const tags = this.extractTags(content);

    return {
      content,
      confidence_score,
      tags,
      provider: 'openai',
      model: provider.model
    };
  }

  /**
   * Generate insight using Anthropic Claude
   */
  private async generateWithAnthropic(
    request: InsightRequest, 
    provider: AIProvider
  ): Promise<InsightResponse> {
    if (!this.anthropic) {
      throw new Error('Anthropic client not initialized');
    }

    const systemPrompt = this.buildSystemPrompt(request);
    const userPrompt = this.buildUserPrompt(request);

    const message = await this.anthropic.messages.create({
      model: provider.model,
      max_tokens: 500,
      temperature: 0.7,
      system: systemPrompt,
      messages: [
        { role: 'user', content: userPrompt }
      ]
    });

    const content = message.content[0]?.type === 'text' ? message.content[0].text : '';
    const confidence_score = this.calculateConfidenceScore(content, request);
    const tags = this.extractTags(content);

    return {
      content,
      confidence_score,
      tags,
      provider: 'anthropic',
      model: provider.model
    };
  }

  /**
   * Generate insight using Google Gemini
   */
  private async generateWithGoogle(
    request: InsightRequest, 
    provider: AIProvider
  ): Promise<InsightResponse> {
    if (!this.google) {
      throw new Error('Google Gemini client not initialized');
    }

    const model = this.google.getGenerativeModel({ model: provider.model });
    const systemPrompt = this.buildSystemPrompt(request);
    const userPrompt = this.buildUserPrompt(request);
    const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const content = response.text();
    
    const confidence_score = this.calculateConfidenceScore(content, request);
    const tags = this.extractTags(content);

    return {
      content,
      confidence_score,
      tags,
      provider: 'google',
      model: provider.model
    };
  }

  /**
   * Build system prompt based on user preferences and insight type
   */
  private buildSystemPrompt(request: InsightRequest): string {
    const personality = request.userPreferences?.ai_personality || 'sage';
    const theme = request.userPreferences?.theme || 'cosmic';
    
    const personalityPrompts = {
      sage: "You are a wise, contemplative AI that provides deep, philosophical insights. Speak with wisdom and gentle guidance.",
      companion: "You are a supportive, empathetic AI companion that offers encouragement and understanding. Be warm and caring.",
      analyst: "You are a thoughtful, analytical AI that helps users understand patterns and make data-driven insights. Be objective and insightful."
    };

    const themePrompts = {
      cosmic: "Use cosmic, dreamy language with metaphors about stars, moons, and the universe. Embrace the mystical and ethereal.",
      minimal: "Use clear, concise language. Be direct and practical in your communication.",
      dark: "Use introspective, deep language. Embrace the complexity of human emotions and thoughts."
    };

    const insightTypePrompts = {
      reflection: "Provide a thoughtful reflection on the user's entry. Help them see their thoughts from a new perspective.",
      pattern: "Identify patterns in their mood, emotions, or thoughts. Help them understand recurring themes.",
      advice: "Offer gentle, practical advice based on their entry. Be supportive and actionable.",
      question: "Ask thought-provoking questions that help the user explore their thoughts more deeply.",
      encouragement: "Provide encouragement and positive reinforcement. Help them see their strengths and growth."
    };

    return `${personalityPrompts[personality]}

${themePrompts[theme]}

${insightTypePrompts[request.insightType]}

Guidelines:
- Keep responses under 200 words
- Be empathetic and non-judgmental
- Use "you" to address the user directly
- Avoid generic advice - be specific to their situation
- End with a gentle, supportive tone
- Include relevant cosmic metaphors if using cosmic theme`;
  }

  /**
   * Build user prompt with entry details
   */
  private buildUserPrompt(request: InsightRequest): string {
    let prompt = `User's journal entry:\n"${request.entryContent}"\n\n`;
    
    prompt += `Mood (1-10): ${request.mood}\n`;
    
    if (request.emotions.length > 0) {
      prompt += `Emotions: ${request.emotions.join(', ')}\n`;
    }
    
    if (request.context) {
      prompt += `Context: ${JSON.stringify(request.context)}\n`;
    }
    
    prompt += `\nPlease provide a ${request.insightType} based on this entry.`;
    
    return prompt;
  }

  /**
   * Calculate confidence score based on content quality
   */
  private calculateConfidenceScore(content: string, request: InsightRequest): number {
    let score = 0.5; // Base score

    // Length check (optimal range: 50-200 words)
    const wordCount = content.split(' ').length;
    if (wordCount >= 50 && wordCount <= 200) {
      score += 0.2;
    } else if (wordCount < 30 || wordCount > 300) {
      score -= 0.2;
    }

    // Relevance check (contains words related to the insight type)
    const insightTypeKeywords = {
      reflection: ['reflect', 'consider', 'perspective', 'understand', 'realize'],
      pattern: ['pattern', 'trend', 'often', 'frequently', 'recurring', 'consistent'],
      advice: ['suggest', 'recommend', 'try', 'consider', 'might', 'could'],
      question: ['?', 'wonder', 'think', 'consider', 'what if', 'how'],
      encouragement: ['great', 'wonderful', 'proud', 'amazing', 'strength', 'growth']
    };

    const keywords = insightTypeKeywords[request.insightType] || [];
    const hasRelevantKeywords = keywords.some(keyword => 
      content.toLowerCase().includes(keyword)
    );
    
    if (hasRelevantKeywords) {
      score += 0.2;
    }

    // Personalization check (contains "you" or addresses user directly)
    if (content.toLowerCase().includes('you') || content.toLowerCase().includes('your')) {
      score += 0.1;
    }

    // Ensure score is between 0 and 1
    return Math.max(0, Math.min(1, score));
  }

  /**
   * Extract relevant tags from the insight content
   */
  private extractTags(content: string): string[] {
    const tags: string[] = [];
    const contentLower = content.toLowerCase();

    // Mood-related tags
    const moodTags = ['positive', 'negative', 'neutral', 'hopeful', 'concerned', 'excited', 'calm', 'anxious'];
    moodTags.forEach(tag => {
      if (contentLower.includes(tag)) {
        tags.push(tag);
      }
    });

    // Insight type tags
    const typeTags = ['reflection', 'pattern', 'advice', 'question', 'encouragement'];
    typeTags.forEach(tag => {
      if (contentLower.includes(tag)) {
        tags.push(tag);
      }
    });

    // Cosmic theme tags
    const cosmicTags = ['star', 'moon', 'cosmic', 'universe', 'galaxy', 'dream', 'magic', 'mystical'];
    cosmicTags.forEach(tag => {
      if (contentLower.includes(tag)) {
        tags.push(tag);
      }
    });

    // Personal growth tags
    const growthTags = ['growth', 'learning', 'development', 'progress', 'journey', 'wisdom', 'insight'];
    growthTags.forEach(tag => {
      if (contentLower.includes(tag)) {
        tags.push(tag);
      }
    });

    return [...new Set(tags)]; // Remove duplicates
  }

  /**
   * Get available AI providers
   */
  getAvailableProviders(): AIProvider[] {
    const providers: AIProvider[] = [];

    if (this.openai && process.env.OPENAI_API_KEY) {
      providers.push({
        name: 'openai',
        model: 'gpt-4',
        apiKey: process.env.OPENAI_API_KEY
      });
    }

    if (this.anthropic && process.env.ANTHROPIC_API_KEY) {
      providers.push({
        name: 'anthropic',
        model: 'claude-3-sonnet-20240229',
        apiKey: process.env.ANTHROPIC_API_KEY
      });
    }

    if (this.google && process.env.GOOGLE_API_KEY) {
      providers.push({
        name: 'google',
        model: 'gemini-pro',
        apiKey: process.env.GOOGLE_API_KEY
      });
    }

    return providers;
  }
}


