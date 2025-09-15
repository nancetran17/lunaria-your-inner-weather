# Lunaria: Your Inner Weather 🌙

An AI-powered journaling application that helps you track your thoughts and feelings while providing personalized insights through advanced AI models. Built with a dreamy, cosmic aesthetic that makes self-reflection feel like navigating your inner universe.

## ✨ Features

### Core Functionality
- **Journal Entries**: Capture thoughts, feelings, and contextual information
- **Mood Tracking**: Rate your emotional state on a 1-10 scale
- **AI Insights**: Get personalized reflections from multiple AI providers
- **Pattern Recognition**: Discover trends in your emotional landscape
- **Privacy-First**: All data is encrypted and never shared

### AI Personalities
- **The Sage** (GPT-4): Wise, contemplative insights
- **The Dreamer** (Claude): Gentle, empathetic reflections  
- **The Explorer** (Gemini): Curious, multi-faceted perspectives

### Premium Features
- Unlimited AI insights
- Voice journaling with conversational AI
- Advanced analytics and pattern recognition
- Priority support

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 13+
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/lunaria-your-inner-weather.git
   cd lunaria-your-inner-weather
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install client dependencies
   cd client && npm install
   
   # Install server dependencies
   cd ../server && npm install
   ```

3. **Set up the database**
   ```bash
   # Create PostgreSQL database
   createdb lunaria
   
   # Run the schema
   psql lunaria < server/database/schema.sql
   ```

4. **Configure environment variables**
   ```bash
   # Copy environment template
   cp server/env.example server/.env
   
   # Edit server/.env with your configuration
   ```

5. **Start the development servers**
   ```bash
   # From the root directory
   npm run dev
   ```

This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## 🛠️ Development Setup

### Environment Variables

Create a `.env` file in the `server/` directory:

```env
# Server Configuration
NODE_ENV=development
PORT=3001
CORS_ORIGIN=http://localhost:3000

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=lunaria
DB_USER=postgres
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d

# AI Provider API Keys
OPENAI_API_KEY=your-openai-api-key
ANTHROPIC_API_KEY=your-anthropic-api-key
GOOGLE_API_KEY=your-google-api-key

# Stripe Configuration (for premium subscriptions)
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
STRIPE_WEBHOOK_SECRET=your-stripe-webhook-secret
```

### Database Schema

The application uses PostgreSQL with the following main tables:

- **users**: User accounts and preferences
- **entries**: Journal entries with mood and context
- **insights**: AI-generated insights linked to entries
- **subscriptions**: Premium subscription management

See `server/database/schema.sql` for the complete schema.

### API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user info

#### Entries
- `GET /api/entries` - Get user entries (with filtering)
- `POST /api/entries` - Create new entry
- `GET /api/entries/:id` - Get specific entry
- `PUT /api/entries/:id` - Update entry
- `DELETE /api/entries/:id` - Delete entry
- `POST /api/entries/:id/generate-insight` - Generate AI insight

#### Insights
- `GET /api/insights` - Get user insights
- `GET /api/insights/:id` - Get specific insight
- `PUT /api/insights/:id` - Update insight (feedback, favorites)
- `DELETE /api/insights/:id` - Delete insight
- `POST /api/insights/:id/feedback` - Submit feedback
- `POST /api/insights/:id/favorite` - Toggle favorite

## 🎨 Design System

### Cosmic Theme
Lunaria uses a dreamy, space-inspired design system:

- **Colors**: Deep indigo, cosmic purple, glowing turquoise
- **Typography**: Playfair Display (headings), Poppins (body)
- **Effects**: Glassmorphism panels, animated starfields, soft glows
- **Interactions**: Smooth transitions, gentle micro-animations

### Components
- `cosmic-panel`: Glassmorphism container with soft glow
- `cosmic-button`: Primary action button with gradient
- `cosmic-input`: Styled input fields with focus effects
- `cosmic-text-*`: Typography classes for different text styles

## 🧠 AI Integration

### Supported Providers
- **OpenAI**: GPT-4 for comprehensive insights
- **Anthropic**: Claude for empathetic reflections
- **Google**: Gemini for multi-perspective analysis

### Insight Types
- **Reflection**: Thoughtful analysis of entries
- **Pattern**: Identification of recurring themes
- **Advice**: Gentle, actionable suggestions
- **Question**: Thought-provoking follow-ups
- **Encouragement**: Positive reinforcement

### Customization
Users can choose their preferred AI personality and customize:
- Insight tone (cosmic, minimal, dark)
- Response length and style
- Focus areas (mood, patterns, advice)

## 🔒 Security & Privacy

### Data Protection
- All data encrypted at rest and in transit
- JWT-based authentication with refresh tokens
- Rate limiting on API endpoints
- Input validation and sanitization

### Privacy Features
- Local data processing where possible
- No data sharing with third parties
- User control over data export/deletion
- GDPR and CCPA compliant

## 📱 User Experience

### Onboarding Flow
1. Landing page with cosmic aesthetic
2. First entry submission creates account
3. Guided tour of dashboard features
4. AI personality selection

### Daily Usage
1. Quick mood check-in
2. Journal entry with context
3. AI insight generation
4. Pattern review and reflection

### Premium Experience
- Voice-based journaling
- Conversational AI interactions
- Advanced analytics dashboard
- Unlimited insights and features

## 🚀 Deployment

### Production Setup

1. **Environment Configuration**
   ```bash
   NODE_ENV=production
   # Set production database URLs
   # Configure AI API keys
   # Set up Stripe webhooks
   ```

2. **Database Setup**
   ```bash
   # Run migrations
   npm run migrate
   
   # Seed initial data
   npm run seed
   ```

3. **Build and Deploy**
   ```bash
   # Build client
   cd client && npm run build
   
   # Build server
   cd ../server && npm run build
   
   # Start production server
   npm start
   ```

### Recommended Hosting
- **Frontend**: Vercel (optimized for Next.js)
- **Backend**: AWS ECS or Google Cloud Run
- **Database**: AWS RDS PostgreSQL or Google Cloud SQL
- **CDN**: CloudFront or CloudFlare

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run client tests
cd client && npm test

# Run server tests
cd ../server && npm test

# Run e2e tests
npm run test:e2e
```

### Test Coverage
- Unit tests for all models and services
- Integration tests for API endpoints
- E2E tests for critical user flows
- Performance tests for AI integration

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

### Code Standards
- TypeScript for type safety
- ESLint for code quality
- Prettier for formatting
- Conventional commits for changelog

### Areas for Contribution
- Additional AI providers
- New insight types
- Enhanced analytics
- Mobile app development
- Accessibility improvements

## 📊 Analytics & Monitoring

### Key Metrics
- Daily/Monthly Active Users
- Entry completion rates
- AI insight engagement
- Premium conversion rates
- User retention cohorts

### Monitoring Stack
- Application performance monitoring
- Error tracking and alerting
- Database performance metrics
- AI API usage and costs
- User behavior analytics

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Core journaling functionality
- ✅ AI insight generation
- ✅ Basic dashboard
- ✅ User authentication

### Phase 2 (Next)
- 🔄 Premium subscriptions
- 🔄 Voice journaling
- 🔄 Advanced analytics
- 🔄 Mobile app

### Phase 3 (Future)
- 📅 Community features
- 📅 Therapist integration
- 📅 Wearable device sync
- 📅 Advanced AI models

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI, Anthropic, and Google for AI capabilities
- The React and Next.js communities
- Contributors and beta testers
- Inspiration from mindfulness and journaling practices

## 📞 Support

- **Documentation**: [docs.lunaria.app](https://docs.lunaria.app)
- **Community**: [Discord](https://discord.gg/lunaria)
- **Email**: support@lunaria.app
- **Issues**: [GitHub Issues](https://github.com/your-username/lunaria-your-inner-weather/issues)

---

**Navigate your inner cosmos with care** ✨

Made with 🌙 by the Lunaria team