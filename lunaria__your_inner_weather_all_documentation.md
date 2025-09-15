# Lunaria: Your Inner Weather

## Project Description
An app that can track your thoughts and feelings and gives insights using AI. We'll use Gemini AI or Claude or ChatGPT models to give insights. The users can choose what LLM models they want to use. The app should be stylised and somewhat dreamy. 

There should be a landing page describing the product along with a text box for users to submit their first thought or feeling. This will sign the user up and submit their thought and feelings. The user will have a dashboard page that displays all of their recordings. If they click on a recording, they should be taken to another page that contains their recording and meta information as well as the AI insight/significance. 

For the free tier, users can record as many thoughts and feelings as they wish, but they'll only receive 10 free AI insights. The premium subscription will allow them log unlimited entries and receive unlimited AI insights for $8/month. The premium subscription will also allow users to directly speak to the app to do all recordings. The recording itself will also turn conversational as if it's a conversation between two friends. This means that when the users log their entries, the app will prompt the users guiding questions by talking to the users. Similarly, when the users want to hear the insights, they can also "talk" to the app as if they are hearing advice and suggestions from their close friends. 

## Product Requirements Document
1. Introduction

1.1 Project Name
Lunaria: Your Inner Weather

1.2 Vision
Lunaria aims to provide a deeply personal and insightful journaling experience, helping individuals track, understand, and act upon their thoughts and feelings. By leveraging AI in a dream-like, introspective environment, Lunaria transforms unstructured self-reflection into actionable self-awareness, akin to navigating one's inner cosmos.

1.3 Target Audience
Lunaria is designed for self-reflective individuals across all ages who seek a structured yet intuitive way to capture and analyze their internal landscape. This includes journalers, mindfulness practitioners, and those prone to burnout (e.g., tech, healthcare, education professionals) who need quick emotional check-ins. It also serves creative thinkers, individuals navigating emotional transitions (breakups, new jobs, grief), and a therapy-adjacent audience desiring deeper self-awareness between sessions.

1.4 Core Problems Solved
*   **Messy, unstructured self-reflection:** Lunaria uses AI to organize and clarify random thoughts and feelings throughout the day.
*   **Forgetting environmental context:** The app prompts users to log sensory details (sight, sound, temperature, weather), preserving the context that shapes moods and emotional triggers.
*   **Lack of feedback loop:** AI provides compassionate, personalized insights and reflection prompts.
*   **Losing track of unresolved questions:** The app resurfaces unanswered emotional questions, helping users explore them later.
*   **Low engagement in journaling apps:** Proactive, context-aware prompts encourage consistent habit formation.

1.5 Key Differentiators
*   **Dreamy Aesthetic:** A unique, immersive user experience with a dark, cosmic motif and ethereal UI elements.
*   **AI-Powered Personalization:** Offers choice of LLM models (Gemini, Claude, ChatGPT) presented as distinct personalities ("The Dreamer," "The Sage," "The Explorer").
*   **Conversational Journaling (Premium):** A unique, friend-like conversational mode for logging entries and receiving insights via voice.
*   **Contextual Insight Generation:** Beyond just thoughts, insights are derived from correlating moods with detailed environmental data.

2. Goals & Objectives

2.1 Business Goals (Key Performance Indicators - KPIs)
*   Achieve a high Daily Active User (DAU) to Monthly Active User (MAU) ratio.
*   Maintain a healthy average of entries per user per week.
*   Ensure high insight usage per entry, indicating value.
*   Achieve a strong premium subscription conversion rate.
*   Maintain high retention rates at 1, 4, and 12 weeks.
*   Maximize the percentage of proactive prompts that result in completed entries.

2.2 User Goals
*   Efficiently capture thoughts, feelings, and environmental context.
*   Understand patterns and trends in their mood and emotional triggers.
*   Receive gentle, friend-like feedback and reflection prompts from AI.
*   Track and revisit unanswered emotional questions for personal growth.
*   Be prompted at the opportune moment to engage with the app rather than relying on manual remembrance.

3. Feature Set & Requirements

3.1 Core Functionality

3.1.1 Landing Page
*   **Description:** A visually appealing page that introduces "Lunaria: Your Inner Weather."
*   **Elements:**
    *   Project description with dreamy aesthetic.
    *   A prominent text box for users to submit their first thought or feeling.
    *   Submission of this first entry automatically triggers user sign-up.

3.1.2 Entry Submission
*   **Methods:**
    *   Text input (free and premium).
    *   Voice input (premium only).
*   **Guided Prompts (Standard):** When logging an entry, the app will prompt users to note:
    *   What environment they are seeing around them (description).
    *   What they are hearing.
    *   What the weather feels like.
    *   What the temperature feels like.
    *   What they are feeling or thinking at this very moment.
    *   Why they are feeling or thinking that.
    *   What unanswered questions they have about these thoughts/feelings that they want to revisit.
*   **Conversational Mode (Premium - Voice):** The app will guide the user through the entry process with conversational prompts, as if speaking to a friend.

3.1.3 Dashboard Page
*   **Summary Box:** A summary of thoughts and dreams recorded throughout the day. When filters are applied, this box updates to summarize filtered entries.
*   **Insight Box:** Displays mood analysis, trend identification, and pattern recognition presented in graphs or charts. This box updates based on applied filters.
*   **Advice Box:** Contains actionable items and best next steps derived from insights. This box updates based on applied filters.
*   **Entry Display:** Chronological list of all recordings.
*   **Filtering Options:**
    *   Search by keyword, environment, or mood.
    *   Filter by date range, user-added tags, or sensory elements (sight, sound, temperature).
    *   Sort by mood intensity or entry length.
    *   "Similar entries" quick link for related recordings.

3.1.4 Recording Detail Page
*   **Access:** Clicking on any recording from the dashboard navigates to this page.
*   **Content:**
    *   User's original entry.
    *   AI insight/significance for that specific entry.
    *   **Meta Information Displayed:**
        *   Timestamp (date & time).
        *   Mood(s) & intensity score.
        *   Environment description (sight, sound, temperature, weather - structured + free text).
        *   Thoughts/feelings at the moment.
        *   "Why" explanation.
        *   Unanswered questions to revisit.
        *   Auto-generated keywords.
        *   AI model used for that insight.
        *   Insight history for that entry (if applicable, e.g., if re-generated or refined).

3.1.5 AI Insights
*   **Categories:**
    *   Mood & sentiment analysis (tone scoring and emotional labeling).
    *   Environment–mood correlation (linking weather, sounds, sights to mood changes).
    *   Trend & pattern recognition (spotting recurring themes over time).
    *   Summarization (condensing raw entries into key takeaways).
    *   Unanswered question follow-up (resurfacing and helping explore them later).
    *   Gentle advice & prompts (reflective rather than prescriptive).
*   **Presentation Style:**
    *   Default: Friendly conversational tone (e.g., "It seems that quiet mornings often bring you a sense of calm…").
    *   Option: Bullet-point mode for quick clarity.
    *   Presented as "Insight cards" with a headline + short explanation + optional follow-up question.
*   **Undesirable Insights (to be avoided):**
    *   Purely repeating the details of the thoughts.
    *   Statements that invalidate user feelings/thoughts.
    *   Diagnoses or medical claims.
    *   Harmful prescriptive advice.
    *   Graphic or triggering content (unless explicit user opt-in is implemented in future).
    *   Filler platitudes.
*   **Conversational Insight (Premium - Voice):** Users can "talk" to the app to hear insights, presented as advice and suggestions from a close friend.

3.1.6 LLM Selection & Personalities
*   **Choice:** Users can select their preferred LLM model (Gemini AI, Claude, ChatGPT) from settings.
*   **Personalities:** LLM models are presented with distinct personalities:
    *   "The Dreamer" (for Claude).
    *   "The Sage" (for GPT).
    *   "The Explorer" (for Gemini).

3.2 Free vs. Premium Tiers

3.2.1 Free Tier
*   **Entry Logging:** Unlimited thought and feeling recordings.
*   **AI Insights:** Limited to 10 free AI insights per user per month.
*   **Input Method:** Text-based entries only.

3.2.2 Premium Subscription
*   **Cost:** $8 per month or $80 per year.
*   **Entry Logging:** Unlimited entries.
*   **AI Insights:** Unlimited AI insights.
*   **Voice Journaling:** Ability to directly speak to the app for all recordings.
*   **Conversational Mode:**
    *   App prompts users with guiding questions during entry logging, as if conversing.
    *   Users can "talk" to the app to hear insights and advice in a friend-like conversational manner.

3.2.3 Technical Enforcement (Subscription)
*   **Insight Usage Tracking:** Database will track insight usage per user per month.
*   **Quota Enforcement:** Insight generation will be locked beyond the free quota unless the user has a premium subscription.

3.2.4 Payments & Subscriptions
*   **Platform:** Stripe will be integrated for handling subscriptions, dunning management, and tax compliance.

4. Design & User Experience (UX)

4.1 Aesthetic & Emotional Tone
*   **Overall Feel:** Stylized, somewhat dreamy, making the user feel like they are entering space at night, among the stars. Introspective and calming.

4.2 Color Palette
*   **Primary:** Deep, immersive tones with ethereal gradients.
    *   Midnight blue, deep indigo, cosmic purple.
*   **Accents:** Glowing turquoise, warm magenta, gold highlights.
*   **Effects:** Gradients that subtly shift over time (aurora, drifting clouds). Subtle grain or sparkle textures for depth.

4.3 Typography
*   **Headings:** Elegant yet modern serif fonts (e.g., Playfair Display, Cormorant Garamond) to convey a whimsical feel.
*   **Body Text:** Soft, rounded sans-serif fonts (e.g., Poppins, Inter) for optimal readability.
*   **Special Text:** Italic or low-opacity text for whispered prompts or reflective statements.

4.4 UI Elements
*   **Corners:** Rounded corners (12–16px radius) for a soft, inviting feel.
*   **Panels:** Glassmorphism panels with soft glows, creating a sense of depth and luminosity.
*   **Transitions:** Animated transitions (fade, blur, parallax effects) for smooth and immersive navigation.
*   **Micro-interactions:** Subtle micro-interactions such as twinkling stars or soft pulsing highlights to enhance the dreamy atmosphere and user engagement.

5. Technical Requirements & Architecture

5.1 Tech Stack
*   **Frontend:** Next.js (React) for server-side rendering, enabling smooth page transitions essential for guided prompts and an overall fluid user experience.
*   **Backend:** Node.js (Express or NestJS) or Python (FastAPI) for robust API development, supporting real-time interactions and AI integration.
*   **Database:** PostgreSQL with JSONB for storing structured sensory data (environment details, mood scores) alongside free-text entries, allowing for flexible querying and indexing.
*   **Hosting:**
    *   Frontend: Vercel for efficient deployment and scaling of the Next.js application.
    *   Backend & Database: AWS or GCP for reliable, scalable, and secure infrastructure.
*   **AI API Integration:** OpenAI, Anthropic, Google AI. The architecture will abstract LLM interaction to allow easy swapping or addition of new models.

5.2 LLM Handling
*   **User Preference Storage:** LLM choice is stored within the user's profile in the database.
*   **Dynamic Selection:** Users can change their preferred LLM at any time via settings.
*   **API Abstraction:** A service layer will manage API calls to different LLM providers, ensuring consistency and ease of integration/swapping.

5.3 Scalability
*   **User Estimates:**
    *   6 months: 2,000–5,000 active users.
    *   1 year: 10,000–20,000 active users.
    *   3 years: 50,000+ active users.
*   **Latency Tolerance:**
    *   Ideal: Less than 2 seconds for typical operations (e.g., dashboard load, short entry submission).
    *   Acceptable: Up to 5 seconds for longer entries involving complex AI processing or conversational interactions.
*   **Infrastructure:** Chosen tech stack and hosting providers (AWS/GCP, Vercel) are selected to support horizontal scaling to meet anticipated user growth and demand for AI processing.

5.4 Security & Privacy
*   **Data Encryption:** All user data (entries, meta-information, insights) must be encrypted at rest (database) and in transit (SSL/TLS for all communication).
*   **Compliance:** Adherence to GDPR and CCPA regulations from day one, ensuring user data rights.
*   **Model Training Opt-in:** Explicit user opt-in will be required if any user data is ever considered for model training or improvement purposes (though initial focus is solely on inference).
*   **User Data Control:** Clear and accessible tools for users to export their data and delete their accounts/data at any time.

6. Future Considerations (Nice-to-Haves / Roadmap)

6.1 Contextual Integration
*   **Calendar Integration:**
    *   Detects free time between meetings to intelligently prompt the user for an entry.
    *   Users can set preferred times for prompts or allow smart auto-detection based on their calendar.
    *   Compatibility with both work and personal calendars.
*   **Wearable Integrations:** Connect with wearables (e.g., smartwatches, fitness trackers) to incorporate biometric data (heart rate, sleep patterns) for more context-aware prompts and insights.

6.2 Proactive Engagement
*   **Proactive Check-ins:** The app could offer an option to call the user (via voice or notification, simulating a "butt-dial") at scheduled or intelligently determined times for voice-based journaling.

6.3 Advanced Insights & Data Visualization
*   **Mood Graphs Over Time:** Detailed graphical representations of mood fluctuations, intensity, and environmental correlations over extended periods.
*   **AI-Generated "Memory Collages":** Visual or textual collages generated by AI from sensory logs, providing a unique way to revisit past moments and feelings.
*   **Seasonal Mood Tracking:** Identify patterns related to seasons (e.g., "Winter blues patterns detected"), offering seasonal advice or prompts.

6.4 Richer Media & Community
*   **Photo/Audio Uploads:** Allow users to attach photos or short audio clips to entries to capture sensory moments more comprehensively.
*   **Community Journaling Spaces:** Opt-in, moderated spaces for users to share reflections, connect, and support each other (highly privacy-sensitive, to be implemented with extreme caution).

7. Timeline & Budget

7.1 Timeline
*   **Ideal Launch:** Within 6 weeks from project commencement.

7.2 Budget
*   **Constraints:** No specific budget constraints have been identified at this time, allowing for investment in quality development and infrastructure.

## Technology Stack
## TECHSTACK: Lunaria: Your Inner Weather

This document outlines the recommended technology stack for "Lunaria: Your Inner Weather", an AI-powered application designed to track thoughts and feelings, provide insights, and foster self-reflection. The chosen technologies prioritize a dreamy, immersive user experience, robust AI integration, scalability for rapid user growth, and stringent data privacy.

### 1. Overall Architectural Philosophy

The architecture will adopt a modern, decoupled approach using a frontend-backend separation with microservices principles where appropriate for AI and payment handling. This allows for independent development, deployment, and scaling of components, ensuring optimal performance and flexibility, especially given the rapid 6-week launch timeline and anticipated user growth. Emphasis is placed on leveraging managed services to reduce operational overhead.

### 2. Frontend Technologies

**Framework:** Next.js (React)
**Justification:**
*   **Performance & User Experience:** Next.js provides server-side rendering (SSR) and static site generation (SSG) capabilities, ensuring fast initial page loads and excellent SEO for the landing page. Its client-side routing enables smooth, app-like page transitions, which is crucial for delivering the "dreamy", guided prompt experience and seamless navigation within the dashboard.
*   **Developer Experience:** React's component-based architecture facilitates modular and maintainable UI development. Next.js streamlines development workflows with features like file-system routing and API routes for simplified backend interactions or serverless functions.
*   **Styling & Aesthetics:** Next.js's flexibility in styling (e.g., CSS Modules, Styled Components, Tailwind CSS) will enable the implementation of the specified "dark, black navy blue with stars and space as motif" aesthetic, including rounded corners, glassmorphism panels with soft glows, and animated transitions (fade, blur, parallax) for an immersive "entering space at night" feeling.

**UI/Styling Libraries (Recommended):**
*   **Tailwind CSS:** For rapid and consistent styling, allowing precise control over the dreamy color palette (midnight blue, deep indigo, cosmic purple with glowing accents), gradients, and subtle textures.
*   **Framer Motion:** For advanced animations and micro-interactions (twinkling stars, soft pulsing highlights), crucial for achieving the "dreamy" and "stylized" visual elements and overall emotional tone.
*   **Custom Design System:** Develop reusable React components for UI elements (buttons, input fields, panels) ensuring consistent application of rounded corners (12–16px radius) and glassmorphism effects.

**Typography:**
*   **Headings:** Implement elegant yet modern serif fonts like "Playfair Display" or "Cormorant Garamond" for a whimsical and dreamy feel.
*   **Body Text:** Utilize soft, rounded sans-serif fonts such as "Poppins" or "Inter" for optimal readability, especially for journal entries and insights. Use italic or low-opacity text for whispered prompts.

### 3. Backend Technologies

**Framework:** Node.js (NestJS or Express) OR Python (FastAPI)
**Justification:**
*   **Node.js (NestJS/Express):**
    *   **Asynchronous I/O:** Ideal for handling concurrent requests, especially for interacting with multiple external AI APIs (OpenAI, Anthropic, Google AI) with minimal latency.
    *   **Shared Language (with Frontend):** If Next.js is chosen for frontend, using Node.js for backend allows for a unified JavaScript/TypeScript codebase, simplifying full-stack development and potentially sharing utility functions or validation schemas.
    *   **NestJS:** Provides a structured, opinionated framework (built on Express) with strong TypeScript support, dependency injection, and modular architecture, beneficial for building a scalable and maintainable application with features like user authentication, subscription management, and AI API orchestration.
    *   **Express:** A lightweight and flexible choice for rapid development, suitable for the initial 6-week timeline, though NestJS offers more long-term maintainability for a growing feature set.
*   **Python (FastAPI):**
    *   **AI/ML Ecosystem:** Python is the de facto language for AI/ML, offering a rich ecosystem of libraries for data processing and potentially for any custom pre- or post-processing of AI insights. While LLM inference is handled by external APIs, Python's strength in this area could be an advantage for future, more complex AI features.
    *   **Performance:** FastAPI is known for its high performance due to its asynchronous nature (built on ASGI) and Pydantic for data validation.
*   **Recommendation:** Node.js with NestJS is slightly favored given the Next.js frontend, providing full-stack TypeScript benefits and a robust framework for managing user profiles, subscriptions, and orchestrating multiple LLM APIs.

**API Design:**
*   **RESTful API:** Standard HTTP methods and clear resource-based URLs for interacting with user data, entries, insights, and subscription management.
*   **API Gateway:** Consider using an API Gateway (e.g., AWS API Gateway) for managing traffic, authentication, and potentially rate limiting, particularly for AI insight generation.

### 4. Database Technologies

**Primary Database:** PostgreSQL with JSONB
**Justification:**
*   **Relational Strength:** PostgreSQL provides robust relational capabilities for managing core user data (profiles, authentication details), subscription information (plan, status, billing cycles), and tracking AI insight usage per user/month.
*   **JSONB Flexibility:** The JSONB data type is crucial for storing semi-structured or unstructured data efficiently. This is ideal for:
    *   **Sensory & Contextual Data:** Capturing the diverse and evolving meta-information for each entry (timestamp, mood(s), environment descriptions – sight, sound, temperature, weather, associated mood, auto-generated keywords, user-added tags, "Why" explanation, unanswered questions, AI model used, insight history).
    *   **AI Insight Customization:** Storing the various components of AI insights (mood analysis, trend identification, pattern recognition, summary, advice) which might evolve in structure.
    *   **User Preferences:** Storing user-selected LLM models ("The Dreamer", "The Sage", "The Explorer") and presentation preferences (bullet points vs. conversational tone).
*   **Scalability & Reliability:** PostgreSQL is a mature and highly scalable database, supporting complex queries and high transaction volumes, suitable for managing 50k+ users. Managed services (AWS RDS, GCP Cloud SQL) simplify operations.

### 5. AI/Machine Learning Integration

**LLM Providers:**
*   OpenAI (ChatGPT models)
*   Anthropic (Claude models)
*   Google AI (Gemini models)
**Justification:**
*   **User Choice & Customization:** The ability for users to choose their preferred LLM model directly impacts their experience, aligning with the "friend-like conversation" and different "personalities" (e.g., "The Dreamer" for Claude, "The Sage" for GPT, "The Explorer" for Gemini).
*   **Redundancy & Future-Proofing:** Abstracting the LLM API calls allows for easy swapping between providers, mitigating dependency on a single vendor and enabling future integration of new, more advanced models.
*   **Core Functionality:** These models are essential for mood analysis, trend identification, pattern recognition, summarization, gentle advice, and conversational interactions.

**Voice-to-Text (STT) & Text-to-Voice (TTS) APIs (for Premium Features):**
*   **STT (e.g., Google Cloud Speech-to-Text, OpenAI Whisper API):** Converts spoken entries into text for processing by LLMs, enabling the "voice journaling" feature.
*   **TTS (e.g., Google Cloud Text-to-Speech, AWS Polly, OpenAI TTS API):** Converts AI insights and guiding prompts back into natural-sounding speech, delivering the "conversational" and "friend-like" interaction for premium users.
**Justification:** Crucial for delivering the premium "directly speak to the app" and "conversational" journaling and insight experience.

**Abstraction Layer for LLMs:**
*   Implement a service layer in the backend that acts as an interface to the different LLM APIs. This service will handle:
    *   Routing requests to the user-selected LLM.
    *   Managing API keys securely.
    *   Implementing rate limiting and retry mechanisms.
    *   Standardizing input/output formats from different LLMs.
    *   Enforcing free vs. premium insight usage limits by tracking insight consumption per user per month in the database.

### 6. Authentication & Authorization

**Methodology:** JWT (JSON Web Tokens) or Session-based authentication.
**Justification:**
*   **Security:** Secure user registration and login.
*   **User Management:** Managing user profiles, roles (free/premium), and access control to their data.
*   **Stripe Integration:** Authentication system will integrate with Stripe customer IDs for subscription management.

### 7. Payment Processing

**Platform:** Stripe
**Justification:**
*   **Subscription Management:** Stripe provides comprehensive tools for handling recurring subscriptions ($8/month or $80/year), billing, invoicing, and managing customer data.
*   **Dunning Management:** Automated processes for managing failed payments and retries, minimizing churn.
*   **Tax Handling:** Simplifies tax calculation and compliance, critical for a product with a global user base.
*   **Webhooks:** Essential for real-time updates on subscription status changes (e.g., new subscription, cancellation, renewal) to update user access levels in the application database.

### 8. Deployment & Hosting

**Frontend Hosting:** Vercel
**Justification:**
*   **Optimized for Next.js:** Vercel is built by the creators of Next.js, offering seamless deployment, automatic scaling, and global CDN for fast content delivery.
*   **CI/CD Integration:** Built-in Git integration for continuous deployment, accelerating the 6-week timeline.

**Backend & Database Hosting:** AWS / Google Cloud Platform (GCP)
**Justification:**
*   **Scalability & Reliability:** Both AWS and GCP offer robust, scalable, and highly available infrastructure necessary to support projected user growth (50k+ users in 3 years).
*   **Managed Services:**
    *   **Database (e.g., AWS RDS PostgreSQL / GCP Cloud SQL for PostgreSQL):** Fully managed database services reduce operational burden, providing automatic backups, patching, and scaling.
    *   **Backend (e.g., AWS ECS / GCP Cloud Run / AWS Lambda / GCP Cloud Functions):** Containerization (ECS/Cloud Run) or serverless functions (Lambda/Cloud Functions) allow for efficient scaling of the backend based on demand, ensuring latency remains within acceptable limits (<2s ideal, up to 5s for long entries).
    *   **Object Storage (e.g., AWS S3 / GCP Cloud Storage):** For storing any static assets or potentially future media uploads (e.g., photo/audio for sensory moments).
*   **Global Reach:** Cloud providers' extensive network of data centers ensures low latency for users worldwide.

### 9. Monitoring & Logging

**Tools (Examples):**
*   **Application Performance Monitoring (APM):** New Relic, Datadog, or Sentry for tracking application health, performance bottlenecks, and error rates.
*   **Logging:** Centralized logging solutions (e.g., AWS CloudWatch, GCP Cloud Logging, ELK Stack) for collecting, storing, and analyzing application logs, crucial for debugging and understanding user behavior.
*   **Analytics:** Integrate analytics platforms (e.g., Google Analytics, Mixpanel) to track key performance indicators (KPIs) like DAU/MAU, entries per user/week, insight usage, premium conversion rate, and retention.

### 10. Security & Privacy

Given the sensitive nature of personal thoughts and feelings:
*   **Data Encryption:** All data will be encrypted at rest (database, storage) and in transit (TLS/SSL for all network communication).
*   **Compliance:** Design will adhere to GDPR and CCPA regulations from day one, including explicit consent mechanisms.
*   **Data Minimization:** Only necessary data will be collected and stored.
*   **User Control:** Provide clear tools for users to export their data and request data deletion.
*   **LLM Data Usage:** Implement explicit opt-in mechanisms for any user data that might be used for LLM model training by third-party providers, or ensure models are used in non-training modes.
*   **Access Control:** Strict role-based access control (RBAC) to ensure only authorized personnel and processes can access sensitive data.
*   **Regular Security Audits:** Conduct periodic security audits and penetration testing.

### 11. Development Tools & Practices

*   **Version Control:** Git (managed via GitHub or GitLab) for collaborative code management.
*   **CI/CD Pipelines:** Automated build, test, and deployment pipelines (e.g., GitHub Actions, Vercel built-in CI/CD) to ensure rapid and reliable delivery.
*   **Testing:** Comprehensive unit, integration, and end-to-end tests for both frontend and backend to maintain code quality and prevent regressions.
*   **Code Review:** Mandatory code reviews to ensure quality, consistency, and knowledge sharing.

This technology stack provides a robust, scalable, and secure foundation for "Lunaria: Your Inner Weather", enabling the delivery of its unique user experience and AI-driven insights within the aggressive 6-week timeline and supporting long-term growth.

## Project Structure
PROJECT STRUCTURE

This document outlines the directory and file organization for the "Lunaria: Your Inner Weather" application. The project adopts a monorepo-like structure, separating the frontend (Next.js) and backend (Node.js/Express) into distinct directories, alongside shared configuration and documentation.

lunaria-app/
│   README.md                        
│   Project overview, setup instructions.
│
│   .env.example                     
│   Template for environment variables required for both client and server.
│
│   package.json                     
│   Root workspace file, defining shared scripts or project metadata.
│
│   .gitignore                       
│   Specifies intentionally untracked files to ignore.
│
└── client/                          
    │   Next.js frontend application.
    │
    ├── public/                      
    │   Static assets served by Next.js.
    │   ├── images/                  
    │   │   Dreamy background textures, star motifs, logos.
    │   └── icons/                   
    │       Application icons and favicons.
    │
    ├── src/                         
    │   Main source code for the Next.js application.
    │   ├── pages/                   
    │   │   Next.js page routes.
    │   │   ├── index.tsx            
    │   │   │   Landing page with initial thought submission and sign-up.
    │   │   ├── dashboard.tsx        
    │   │   │   User dashboard displaying entries, summaries, and insights.
    │   │   ├── entries/[id].tsx     
    │   │   │   Detail page for a single entry, displaying meta-info and AI insights.
    │   │   ├── settings.tsx         
    │   │   │   User settings, including LLM preference and subscription management.
    │   │   ├── subscriptions.tsx    
    │   │   │   Subscription management and payment page.
    │   │   └── api/                 
    │   │       Next.js API routes (e.g., for proxying, NextAuth.js).
    │   │       ├── auth/[...nextauth].ts
    │   │       │   Authentication API routes (if using NextAuth.js).
    │   │       └── llm-proxy.ts     
    │   │           Proxy for LLM calls to protect API keys (optional).
    │   │
    │   ├── components/              
    │   │   Reusable React components.
    │   │   ├── layout/              
    │   │   │   Layout wrappers (e.g., "Layout.tsx", "Navigation.tsx").
    │   │   ├── ui/                  
    │   │   │   Generic UI elements ("Button.tsx", "Input.tsx", "Modal.tsx", "LoadingSpinner.tsx").
    │   │   ├── forms/               
    │   │   │   Specific form components ("EntryForm.tsx", "SubscriptionForm.tsx").
    │   │   ├── dashboard/           
    │   │   │   Dashboard-specific components ("SummaryBox.tsx", "InsightBox.tsx", "AdviceBox.tsx").
    │   │   ├── entries/             
    │   │   │   Components for displaying and interacting with entries ("EntryCard.tsx", "EntryDetailDisplay.tsx").
    │   │   ├── visuals/             
    │   │   │   Components for visual aesthetics ("DreamyBackground.tsx", "StarField.tsx", "GlassmorphismPanel.tsx").
    │   │   └── auth/                
    │   │       Authentication-related UI ("SignInForm.tsx", "SignUpForm.tsx").
    │   │
    │   ├── styles/                  
    │   │   Application styling.
    │   │   ├── globals.css          
    │   │   │   Global CSS styles, TailwindCSS base.
    │   │   ├── theme.ts             
    │   │   │   TailwindCSS configuration extensions, color palette definitions.
    │   │   └── _variables.scss/.css 
    │   │       CSS variables for common design tokens (fonts, spacing).
    │   │
    │   ├── lib/                     
    │   │   Client-side utilities and configurations.
    │   │   ├── api/                 
    │   │   │   Functions for interacting with the backend API ("entries.ts", "auth.ts", "subscriptions.ts").
    │   │   ├── hooks/               
    │   │   │   Custom React hooks ("useAuth.ts", "useEntries.ts").
    │   │   ├── context/             
    │   │   │   React Context APIs ("AuthContext.tsx", "ThemeContext.tsx", "LLMContext.tsx").
    │   │   ├── constants/           
    │   │   │   Application-wide constants (LLM personalities, subscription tiers).
    │   │   └── utils/               
    │   │       Client-side helper functions (date formatting, form validation).
    │   │
    │   └── types/                   
    │       TypeScript type definitions for client-side data structures.
    │
    ├── package.json                 
    │   Frontend-specific dependencies and scripts.
    ├── next.config.js               
    │   Next.js configuration file.
    └── tsconfig.json                
        TypeScript configuration for the client.

└── server/                          
    │   Node.js/Express backend application.
    │
    ├── src/                         
    │   Main source code for the backend.
    │   ├── app.ts                   
    │   │   Main application entry point, Express app setup.
    │   │
    │   ├── config/                  
    │   │   Configuration files.
    │   │   ├── index.ts             
    │   │   │   Central configuration loading from environment variables.
    │   │   ├── database.ts          
    │   │   │   Database connection settings.
    │   │   ├── llm-providers.ts     
    │   │   │   LLM API configurations and keys.
    │   │   └── stripe.ts            
    │   │       Stripe API keys and webhook secrets.
    │   │
    │   ├── controllers/             
    │   │   Handle incoming HTTP requests and delegate to services.
    │   │   ├── authController.ts    
    │   │   │   User registration, login, logout.
    │   │   ├── entryController.ts   
    │   │   │   CRUD operations for user entries.
    │   │   ├── insightController.ts 
    │   │   │   Endpoints for generating and retrieving AI insights.
    │   │   ├── subscriptionController.ts
    │   │   │   Handles Stripe webhooks and subscription management.
    │   │   └── userController.ts    
    │   │       User profile management and settings.
    │   │
    │   ├── services/                
    │   │   Business logic and interactions with external APIs/models.
    │   │   ├── authService.ts       
    │   │   │   Authentication logic (JWT token generation/verification).
    │   │   ├── entryService.ts      
    │   │   │   Logic for filtering, sorting, and retrieving entries.
    │   │   ├── insightService.ts    
    │   │   │   Manages AI insight generation, caching, and quota enforcement.
    │   │   ├── llmService.ts        
    │   │   │   Abstracted interface for integrating different LLM providers (OpenAI, Anthropic, Google AI).
    │   │   ├── subscriptionService.ts
    │   │   │   Manages user subscriptions and integrates with Stripe API.
    │   │   └── voiceService.ts      
    │   │       Handles voice-to-text and text-to-voice for premium features.
    │   │
    │   ├── models/                  
    │   │   Database schema definitions (e.g., TypeORM entities, Sequelize models).
    │   │   ├── User.ts              
    │   │   │   User profile, authentication details, LLM preference, insight usage, subscription status.
    │   │   ├── Entry.ts             
    │   │   │   User's recorded thoughts/feelings with meta-information (timestamp, environment_context JSONB, mood, tags, questions).
    │   │   ├── Insight.ts           
    │   │   │   Stored AI insights, linked to entries, including model used and content.
    │   │   └── Subscription.ts      
    │   │       User's subscription details, Stripe customer ID, status.
    │   │
    │   ├── routes/                  
    │   │   Defines API endpoints and links them to controllers.
    │   │   ├── authRoutes.ts        
    │   │   ├── entryRoutes.ts       
    │   │   ├── insightRoutes.ts     
    │   │   ├── subscriptionRoutes.ts
    │   │   └── userRoutes.ts        
    │   │
    │   ├── middleware/              
    │   │   Express middleware functions.
    │   │   ├── authMiddleware.ts    
    │   │   │   Authentication and authorization checks.
    │   │   ├── errorHandler.ts      
    │   │   │   Centralized error handling.
    │   │   └── quotaMiddleware.ts   
    │   │       Enforces insight usage limits for free-tier users.
    │   │
    │   └── utils/                   
    │       Backend helper functions (e.g., logging, data validation, crypto utilities).
    │       └── logger.ts            
    │
    ├── migrations/                  
    │   Database migration scripts (e.g., for TypeORM, Knex).
    │   ├── YYYYMMDDHHMMSS_create_users_table.ts
    │   ├── YYYYMMDDHHMMSS_create_entries_table.ts
    │   ├── YYYYMMDDHHMMSS_create_insights_table.ts
    │   └── YYYYMMDDHHMMSS_create_subscriptions_table.ts
    │
    ├── package.json                 
    │   Backend-specific dependencies and scripts.
    └── tsconfig.json                
        TypeScript configuration for the server.

└── docs/                            
    General project documentation.
    ├── API.md                       
    │   Detailed API specification for backend endpoints.
    ├── ARCHITECTURE.md              
    │   High-level system architecture and design decisions.
    └── DATABASE_SCHEMA.md           
        Description and diagrams of the database schema.

└── scripts/                         
    Utility scripts for development, deployment, or maintenance.
    ├── seed.ts                      
    │   Database seeding scripts for development data.
    └── cleanup.ts                   
        Maintenance scripts (e.g., log cleanup).

## Database Schema Design
--- SCHEMA DESIGN ---

The database schema for "Lunaria: Your Inner Weather" is designed to store user data, their journal entries, and the AI-generated insights, along with configurations for the LLM models. PostgreSQL is chosen for its robust support for relational data and advanced features like JSONB for flexible, semi-structured data.

**1. USERS Table**

*   **Purpose**: Stores user authentication details, subscription status, and personalized settings.
*   **Columns**:
    *   `user_id` (UUID, Primary Key): Unique identifier for each user.
    *   `email` (TEXT, UNIQUE, NOT NULL): User's email, used for login.
    *   `hashed_password` (TEXT, NULLABLE): Stores hashed password for users signing up directly (NULL for OAuth users).
    *   `auth_provider` (VARCHAR(20), NULLABLE): e.g., 'email', 'google', 'apple'.
    *   `provider_id` (TEXT, NULLABLE): Unique ID from external OAuth providers.
    *   `created_at` (TIMESTAMP WITH TIME ZONE, NOT NULL, DEFAULT CURRENT_TIMESTAMP): Timestamp of user creation.
    *   `updated_at` (TIMESTAMP WITH TIME ZONE, NOT NULL, DEFAULT CURRENT_TIMESTAMP): Last update timestamp for user record.
    *   `subscription_status` (VARCHAR(10), NOT NULL, DEFAULT 'Free', CHECK (subscription_status IN ('Free', 'Premium'))): Current subscription tier.
    *   `stripe_customer_id` (TEXT, UNIQUE, NULLABLE): Links to Stripe's customer ID for subscription management.
    *   `current_llm_model_id` (UUID, Foreign Key to `LLM_MODELS.llm_model_id`, NOT NULL): User's preferred LLM for insights.
    *   `insight_count_this_month` (INTEGER, NOT NULL, DEFAULT 0): Tracks free insights used in the current billing cycle.
    *   `last_insight_reset_date` (DATE, NOT NULL, DEFAULT CURRENT_DATE): Date when `insight_count_this_month` was last reset.
    *   `locale` (VARCHAR(10), NULLABLE, DEFAULT 'en-US'): User's preferred language/locale.
    *   `timezone` (TEXT, NULLABLE): User's timezone for accurate time display.

**2. ENTRIES Table**

*   **Purpose**: Stores individual thoughts/feelings entries submitted by users, along with their associated meta-information.
*   **Columns**:
    *   `entry_id` (UUID, Primary Key): Unique identifier for each entry.
    *   `user_id` (UUID, Foreign Key to `USERS.user_id`, NOT NULL): Links the entry to a specific user.
    *   `timestamp` (TIMESTAMP WITH TIME ZONE, NOT NULL, DEFAULT CURRENT_TIMESTAMP): The exact date and time the entry was recorded.
    *   `user_input_raw` (TEXT, NOT NULL): The original text or transcribed speech of the user's thought/feeling.
    *   `environment_sight` (TEXT, NULLABLE): Description of what the user was seeing.
    *   `environment_sound` (TEXT, NULLABLE): Description of what the user was hearing.
    *   `environment_temperature` (TEXT, NULLABLE): Description of the temperature felt.
    *   `environment_weather` (TEXT, NULLABLE): Description of the weather.
    *   `current_activity` (TEXT, NULLABLE): What the user was doing at the moment of recording.
    *   `moods` (JSONB, NULLABLE): Array of mood objects, e.g., `[{"label": "joy", "intensity": 8}, {"label": "calm", "intensity": 6}]`.
    *   `why_explanation` (TEXT, NULLABLE): User's explanation for their feelings/thoughts.
    *   `unanswered_questions` (TEXT, NULLABLE): Questions the user has about their thoughts/feelings they want to revisit.
    *   `auto_generated_keywords` (JSONB, NULLABLE): AI-generated keywords from the entry, e.g., `["reflection", "stress", "work"]`.
    *   `user_added_tags` (JSONB, NULLABLE): User-defined tags, e.g., `["morning_routine", "commute", "family"]`.
    *   `is_voice_entry` (BOOLEAN, NOT NULL, DEFAULT FALSE): Flag indicating if the entry was recorded via voice.
    *   `created_at` (TIMESTAMP WITH TIME ZONE, NOT NULL, DEFAULT CURRENT_TIMESTAMP): Timestamp of entry creation.
    *   `updated_at` (TIMESTAMP WITH TIME ZONE, NOT NULL, DEFAULT CURRENT_TIMESTAMP): Last update timestamp for the entry.

**3. AI_INSIGHTS Table**

*   **Purpose**: Stores AI-generated insights for user entries. Designed to allow for multiple categories of insights or regenerated insights for a single entry.
*   **Columns**:
    *   `insight_id` (UUID, Primary Key): Unique identifier for each insight.
    *   `entry_id` (UUID, Foreign Key to `ENTRIES.entry_id`, NOT NULL): Links the insight to a specific entry.
    *   `llm_model_id` (UUID, Foreign Key to `LLM_MODELS.llm_model_id`, NOT NULL): The specific LLM model used to generate this insight.
    *   `insight_category` (VARCHAR(50), NOT NULL, CHECK (insight_category IN ('Mood Analysis', 'Trend Recognition', 'Pattern Recognition', 'Summarization', 'Advice', 'Unanswered Question Follow-up'))): The type of insight generated.
    *   `insight_content` (TEXT, NOT NULL): The main body of the AI-generated insight.
    *   `generated_at` (TIMESTAMP WITH TIME ZONE, NOT NULL, DEFAULT CURRENT_TIMESTAMP): Timestamp when the insight was generated.
    *   `tone_score` (NUMERIC(3,2), NULLABLE): Numerical sentiment score (e.g., -1.00 to 1.00).
    *   `emotional_labels` (JSONB, NULLABLE): AI-identified emotional labels, e.g., `["calmness", "hope", "reflection"]`.
    *   `related_patterns` (JSONB, NULLABLE): Details of any recurring patterns identified.
    *   `actionable_items` (JSONB, NULLABLE): Suggested actionable steps, e.g., `["Journal daily for 10 min", "Practice deep breathing"]`.
    *   `follow_up_questions` (JSONB, NULLABLE): Reflective questions for the user, e.g., `["What might be contributing to this feeling?", "How can you nurture this positive emotion further?"]`.
    *   `is_current_primary` (BOOLEAN, NOT NULL, DEFAULT TRUE): Flag to indicate if this is the most current or relevant insight for its category for the given entry.

**4. LLM_MODELS Table**

*   **Purpose**: Stores configurations and metadata for the different Large Language Models that can be used for insights.
*   **Columns**:
    *   `llm_model_id` (UUID, Primary Key): Unique identifier for each LLM model configuration.
    *   `model_name` (VARCHAR(100), UNIQUE, NOT NULL): Official name of the LLM, e.g., 'OpenAI GPT-4o', 'Anthropic Claude 3 Opus'.
    *   `personality_name` (VARCHAR(50), UNIQUE, NOT NULL): The app's designated personality name for this LLM, e.g., 'The Sage', 'The Dreamer'.
    *   `api_endpoint` (TEXT, NOT NULL): The URL endpoint for the LLM's API.
    *   `api_key_env_var` (VARCHAR(100), NOT NULL): The name of the environment variable holding the API key for security.
    *   `is_active` (BOOLEAN, NOT NULL, DEFAULT TRUE): Flag to enable/disable the model.
    *   `default_max_tokens` (INTEGER, NULLABLE): Default maximum tokens for generation requests.
    *   `default_temperature` (NUMERIC(3,2), NULLABLE): Default temperature setting for generation (e.g., 0.7).
    *   `created_at` (TIMESTAMP WITH TIME ZONE, NOT NULL, DEFAULT CURRENT_TIMESTAMP): Timestamp of model configuration creation.
    *   `updated_at` (TIMESTAMP WITH TIME ZONE, NOT NULL, DEFAULT CURRENT_TIMESTAMP): Last update timestamp for the model configuration.

**Relationships:**

*   **One-to-Many (USERS to ENTRIES)**: A `user` can have multiple `entries`.
*   **One-to-Many (ENTRIES to AI_INSIGHTS)**: An `entry` can have multiple `AI_insights` (e.g., different categories of insights, or historical regenerations).
*   **One-to-Many (LLM_MODELS to USERS)**: An `LLM_MODEL` can be the `current_llm_model_id` for multiple `users`.
*   **One-to-Many (LLM_MODELS to AI_INSIGHTS)**: An `LLM_MODEL` can be used to generate many `AI_insights`.

**Indexing Strategy (Planned):**

*   Indexes on foreign key columns (`user_id`, `entry_id`, `llm_model_id`) to optimize joins and ensure referential integrity performance.
*   Index on `email` in `USERS` for fast login and user lookup.
*   Indexes on `timestamp` in `ENTRIES` for efficient chronological retrieval and date-range filtering.
*   Potential GIN indexes on `JSONB` columns (`moods`, `auto_generated_keywords`, `user_added_tags`) if frequent queries or filtering operations are performed on their contents.

**Data Retention & Archiving (Considerations):**

*   Implement a strategy for data retention policies (e.g., how long free tier data is kept after account inactivity) and user data deletion requests as per GDPR/CCPA.
*   Consider partitioning tables like `ENTRIES` and `AI_INSIGHTS` by `user_id` or time if data volume becomes extremely large to improve query performance and manage storage.

## User Flow
USERFLOW

**1. Onboarding & First Entry (Landing Page)**
*   **User Goal:** Submit a first thought/feeling to understand the app's value and implicitly create an account.
*   **Trigger:** User visits the Lunaria website/app for the first time.
*   **Pre-conditions:** None.
*   **Steps:**
    1.  **User Action:** User navigates to `lunaria.app`.
    2.  **System Response:** The "Lunaria: Your Inner Weather" landing page loads.
        *   **UI/Screen Description (Wireframe Concept):**
            *   **Header:** "Lunaria: Your Inner Weather" title in an elegant serif font.
            *   **Hero Section:** Full-screen dreamy, dark cosmic background (midnight blue, deep indigo, cosmic purple with subtle stardust and ethereal gradients). Central, prominent tagline: "Unravel Your Inner Cosmos. Track. Reflect. Grow." Animated subtle twinkling stars and drifting nebula effects.
            *   **Product Description Area:** A glassmorphism panel overlaying the cosmic background, with concise paragraphs explaining the app's core functions (tracking, AI insights, self-awareness). Text uses a soft, rounded sans-serif for readability.
            *   **First Entry Text Area (Call to Action):** A large, inviting glassmorphism text box positioned centrally, below the description. Placeholder text: "What's on your mind or heart right now? Let's capture this moment under the stars..."
            *   **Submission Button:** A glowing, rounded button below the text area: "Submit First Star".
            *   **Implicit Sign-up Note:** Small, italicized text below the button: "Your first entry will create your Lunaria account."
            *   **Footer:** Links to Privacy Policy, Terms of Service.
        *   **Interaction Patterns:**
            *   Page is scrollable to reveal more information.
            *   Text area expands vertically as user types.
            *   Submission button activates when text area is not empty.
    3.  **User Action:** User types their initial thought or feeling into the text box.
    4.  **User Action:** User clicks the "Submit First Star" button.
    5.  **System Response (Backend & Frontend):**
        *   Validates that the input is not empty.
        *   Creates a new user account (using email/device ID or by prompting for explicit credentials if configured for persistence).
        *   Saves the first entry to the database, including timestamp.
        *   Initiates AI insight generation for this entry (this counts as 1 of 10 free insights).
        *   Redirects the user to the Dashboard page.
        *   **UI/Screen Description (Dashboard - First Time):** A "Welcome to Lunaria!" modal or banner may appear briefly. The Dashboard displays the newly submitted recording prominently, with a "Generating Insight..." message if the insight is not yet ready.
*   **Success Metrics:** High conversion rate from landing page visit to first entry submission.
*   **Edge Cases/Error Handling:**
    *   **Empty Submission:** A gentle, non-intrusive message appears below the text box: "Please share something with us to begin your journey!"
    *   **Backend Error:** A subtle notification appears: "An aurora borealis anomaly occurred during saving. Please try again or contact support if the issue persists."

**2. Dashboard - Overview & Filtering**
*   **User Goal:** Review past entries, identify trends, gain insights, and filter information for specific periods or themes.
*   **Trigger:** User logs in, or navigates from a new entry submission.
*   **Pre-conditions:** User has existing entries.
*   **Steps:**
    1.  **System Response:** The Lunaria Dashboard page loads.
        *   **UI/Screen Description (Wireframe Concept):**
            *   **Overall Aesthetic:** Dark cosmic theme, rounded corners (12-16px radius), glassmorphism panels with soft glows, animated transitions.
            *   **Header:** "Lunaria" logo (elegant serif), User Avatar/Profile icon (links to settings), "New Entry" button (stylized star icon).
            *   **Summary Box (Top - Glassmorphism Panel):**
                *   **Headline:** "Your Cosmos Today" (or current selected date range).
                *   **Content:** AI-generated summary of thoughts and moods from entries within the currently selected filter.
            *   **Insight Box (Middle - Glassmorphism Panel):**
                *   **Headline:** "Deep Sky Insights"
                *   **Content:**
                    *   **Mood Analysis:** Intuitive chart (e.g., small, ethereal pie or bar chart using cosmic colors) showing mood distribution.
                    *   **Trend Identification:** Text highlights recurring patterns ("It seems quiet mornings often bring you a sense of calm…").
                    *   **Pattern Recognition:** Text summarizing key recurring themes ("A recurring theme of 'growth' emerged this week related to your personal projects.").
            *   **Advice Box (Below Insight - Glassmorphism Panel):**
                *   **Headline:** "Guiding Constellations"
                *   **Content:** Actionable items and next steps, presented in bullet points with a friendly, conversational tone. Examples: "Perhaps exploring [unanswered question] could shed more light."
            *   **Filtering Options (Collapsible Panel or Dedicated Section):**
                *   **Search Bar:** Glassmorphism input field with placeholder: "Search your galaxy of thoughts..."
                *   **Sort By:** Dropdown: "Date (Newest/Oldest)", "Mood Intensity", "Entry Length".
                *   **Filter By:**
                    *   **Date Range Selector:** Dropdown with common ranges (Today, Last 7 Days, Last Month) and a calendar icon for custom range selection.
                    *   **Mood Tags:** Selectable chips (e.g., "Happy", "Anxious", "Calm", "Reflective") with subtle color coding.
                    *   **Thought/Mood Tags:** User-added or auto-generated clickable tags (e.g., "work," "family," "nature," "creativity").
                    *   **Environment Filters:** Dropdowns/chips for "Sight", "Sound", "Temperature", "Weather".
            *   **Entry List (Below Filters):**
                *   A chronological, scrollable list of entries. Each entry is a small, rounded glassmorphism card.
                *   Each card displays: Date, Time, a brief snippet of the entry text, a mood icon, and a small indicator (star icon) if an AI insight is available.
                *   "Load More" button or infinite scroll at the bottom.
        *   **Interaction Patterns:**
            *   Clicking filter options (date range, tags, environment) instantly updates the content of the Summary, Insight, and Advice boxes, as well as the list of entries below.
            *   Typing in the search bar filters the entry list in real-time.
            *   Clicking an individual entry card navigates to the "Specific Entry View."
            *   Micro-interactions like twinkling stars or soft pulsing highlights on hover over cards/buttons.
*   **Success Metrics:** User engagement with filtering options; average number of filters applied per session; time spent on Dashboard.
*   **Edge Cases/Error Handling:**
    *   **No Entries for Filters:** If a filter combination yields no results, the entry list displays: "No stars align with your current filters. Try a different constellation." The summary/insight/advice boxes adjust to reflect "No data for this selection."

**3. Logging a New Entry (Free Tier)**
*   **User Goal:** Record a new thought/feeling along with contextual information.
*   **Trigger:** User clicks the "New Entry" button from the Dashboard.
*   **Pre-conditions:** User is logged in (Free Tier account).
*   **Steps:**
    1.  **User Action:** User clicks the "New Entry" button.
    2.  **System Response:** A full-screen overlay or dedicated "New Entry" page appears.
        *   **UI/Screen Description (Wireframe Concept):**
            *   **Header:** "Capture a Moment" with a back button.
            *   **Progressive Prompts (Sequential Steps):** Each prompt appears in a new glassmorphism panel, guiding the user through the entry process.
                *   **Step 1: Thought/Feeling (Required):** Large, multi-line text area with placeholder: "What's on your mind or heart right now?"
                *   **Step 2: Environment Context (Optional):**
                    *   Text areas or descriptive dropdowns for: "What do you see around you?", "What do you hear?", "How does the weather feel?", "What's the temperature like?".
                *   **Step 3: Mood & Intensity (Optional):** A selection of mood icons/labels (e.g., "Calm," "Joyful," "Anxious," "Reflective") and a slider for intensity (e.g., 1-5 stars).
                *   **Step 4: Why? (Optional):** Text area: "Why do you feel/think this way?"
                *   **Step 5: Unanswered Questions (Optional):** Text area: "Any questions about this moment you want to revisit later?"
            *   **Navigation Buttons:** "Next", "Previous", "Skip", "Save Entry", "Cancel". "Save Entry" becomes active once the required Step 1 is completed.
            *   **Overall Aesthetic:** Soft, inviting, dark cosmic theme with subtle background animations.
        *   **Interaction Patterns:**
            *   User types into text areas or selects from provided options.
            *   "Next" button advances to the next prompt; "Previous" goes back. "Skip" allows users to bypass optional steps.
            *   "Save Entry" button is prominent when available.
    3.  **User Action:** User fills in their thought/feeling (required) and optionally provides other contextual details across the prompts.
    4.  **User Action:** User clicks "Save Entry."
    5.  **System Response (Backend & Frontend):**
        *   Saves all captured entry data to the database (timestamp, entry text, mood, environment, "why," unanswered questions, auto-generated keywords).
        *   Checks the user's free insight quota (10 per month).
        *   **If insights remain (e.g., 8/10):** Triggers AI insight generation for the new entry. Displays a "Generating Insight..." message on the Dashboard for this entry.
        *   **If no insights remain (0/10):** Saves the entry but does NOT generate an AI insight. A clear, non-blocking message or modal appears: "You've used all your free monthly insights. Upgrade to Premium for unlimited insights!" (with a prominent "Go Premium" call to action).
        *   Redirects to the Dashboard, displaying the new entry at the top of the list (with or without insight, based on quota).
*   **Success Metrics:** Number of new entries created; completion rate of optional fields; click-through rate to Premium page when quota is reached.
*   **Edge Cases/Error Handling:**
    *   **Empty Required Field:** "Please share your thought/feeling to save this moment." (Appears below the text box).
    *   **Backend Save Error:** "A cosmic ray interfered with saving your entry. Please try again or reach out to support."

**4. Logging a New Entry (Premium - Voice/Conversational)**
*   **User Goal:** Record a new thought/feeling and context using voice, guided by a conversational AI.
*   **Trigger:** Premium user clicks the "New Entry" button from the Dashboard.
*   **Pre-conditions:** User has an active Premium subscription.
*   **Steps:**
    1.  **User Action:** Premium user clicks the "New Entry" button.
    2.  **System Response:** A full-screen "New Entry" interface appears, defaulting to conversational voice mode.
        *   **UI/Screen Description (Wireframe Concept):**
            *   **Header:** "Converse with Lunaria" or "Your Cosmic Dialogue" with a back button.
            *   **Central Listening Indicator:** A large, softly pulsing, glowing circle or nebula graphic, visually indicating the app is listening. Twinkling star micro-interactions inside.
            *   **Transcription Display:** Below the listening indicator, a scrollable area displays the real-time transcription of the user's speech and the app's prompts.
            *   **App Voice Prompt (Initial):** Text displayed: "Hello, friend. What's on your mind today? I'm here to listen." (Accompanied by an optional gentle, soothing audio voice).
            *   **Microphone Icon:** A prominent, active microphone button at the bottom.
            *   **Text Input Fallback:** A small "Type instead" link or icon for users who prefer manual input at any point.
            *   **"End Conversation" Button.**
            *   **Overall Aesthetic:** Immersive, calming, with subtle, ethereal background animations (like slow-moving nebulae).
        *   **Interaction Patterns:**
            *   User taps microphone to start speaking. App listens continuously.
            *   App responds with guiding questions based on user's input, maintaining a "friend-like" conversational tone.
            *   Transcription updates in real-time.
            *   Users can tap the microphone again to pause/resume, or use "End Conversation" to finish.
    3.  **User Action:** User taps the microphone icon and begins speaking their initial thought/feeling.
    4.  **System Response (AI - Conversation LLM):**
        *   Transcribes user's speech in real-time.
        *   Processes the transcription to understand context and intent.
        *   Responds with relevant, guiding questions, e.g., "That sounds interesting. Could you tell me a bit about where you are right now? What do you see or hear?" or "And how does that make you feel, deep down?" (These prompts are displayed as text and optionally spoken).
        *   Continues this conversational loop, gently prompting for environmental context, mood, "why" explanation, and "unanswered questions."
    5.  **User Action:** User responds to the app's prompts verbally.
    6.  **System Response (AI - Conversation LLM):** Continues guiding the conversation, adapting to user input, until sufficient detail is gathered or the user explicitly indicates they are done.
    7.  **User Action:** User says "I'm done," or clicks the "End Conversation" button.
    8.  **System Response (Backend & Frontend):**
        *   Collates all transcribed conversational data into a single entry.
        *   Uses NLP to extract relevant meta-information (mood, environment, "why," unanswered questions) from the transcript.
        *   Generates an AI insight for this entry (unlimited for Premium).
        *   Saves the full conversational transcript and extracted data to the database.
        *   Redirects to the Dashboard, displaying the new entry with its generated insight.
*   **Success Metrics:** Number of voice entries; average duration of voice sessions; user satisfaction with conversational flow (via optional in-app feedback).
*   **Edge Cases/Error Handling:**
    *   **Poor Audio Quality:** "I didn't quite catch that, friend. Could you speak a little clearer or closer to your device?"
    *   **No Speech Detected:** "Are you there, friend? Tap the microphone when you're ready to share your thoughts."
    *   **Backend/AI Error:** "A cosmic anomaly briefly interrupted our dialogue. Please try again."

**5. Viewing a Specific Entry & Insight**
*   **User Goal:** Deep dive into a previously recorded entry, review its associated meta-information, and understand the AI-generated insight.
*   **Trigger:** User clicks on an entry card from the Dashboard.
*   **Pre-conditions:** User has at least one saved entry.
*   **Steps:**
    1.  **User Action:** User clicks on an entry card from the Dashboard.
    2.  **System Response:** Navigates to a dedicated "Entry Detail" page.
        *   **UI/Screen Description (Wireframe Concept):**
            *   **Header:** Back button (arrow icon), "Edit" (pencil icon), "Delete" (trash icon).
            *   **Entry Content Panel (Main - Glassmorphism):**
                *   Large, prominent display of the user's original thought/feeling text.
                *   For Premium voice entries, the full conversational transcript is displayed here, indicating who said what.
                *   Typography: Body text in soft sans-serif for comfortable reading.
            *   **Meta Information Panel (Sidebar or Below Entry - Glassmorphism):**
                *   **Timestamp:** "Recorded on [Date] at [Time]".
                *   **Mood(s) & Intensity:** Mood icon(s) and intensity score (e.g., 4/5).
                *   **Environment Context:** Clearly labeled sections for "Sight: [description]," "Sound: [description]," "Weather: [description]," "Temperature: [description]".
                *   **Current Activity:** (If captured during entry).
                *   **Auto-generated Keywords:** List of auto-generated tags (e.g., #reflection, #growth, #challenge).
                *   **User-added Tags:** List of any tags the user manually added.
                *   **"Why" Explanation:** The user's explanation of their feeling.
                *   **Unanswered Questions:** A list of questions the user wanted to revisit for this entry.
                *   **AI Model Used:** "Insight by [LLM Personality e.g., The Sage]".
                *   **Insight History:** (If insights can be regenerated or different LLMs applied).
            *   **AI Insight Panel (Prominent - Glassmorphism, subtle glowing border):**
                *   **Headline:** "Your Cosmic Reflection" or "Insight from The Dreamer".
                *   **Content:** AI insight presented in conversational bullet points, avoiding repetition of input, diagnoses, or unvalidated feelings. Example: "It seems that quiet mornings often bring you a sense of calm when surrounded by [context]. This might indicate a pattern where [trend observed]."
                *   **Optional Follow-up Prompt:** "Would you like to explore this further with The Dreamer?"
                *   **"Regenerate Insight" Button:** Visible only if user is Premium, or if free user has insights remaining and desires a different perspective (if applicable).
                *   **"Speak to Insight" Button (Premium only):** Allows voice interaction with the insight.
            *   **"Similar Entries" Section:** Small, clickable cards linking to other entries with similar keywords, moods, or themes.
            *   **Overall Aesthetic:** Retains the dark cosmic background, with elements arranged for clear information hierarchy.
        *   **Interaction Patterns:**
            *   Clicking the back button returns to the Dashboard.
            *   Clicking "Edit" allows the user to modify the entry details (not the AI insights).
            *   Clicking "Delete" prompts a confirmation before removing the entry.
            *   Clicking "Similar Entries" navigates to that specific entry or filters the dashboard to show similar entries.
            *   "Regenerate Insight" button triggers a new AI call (if allowed by quota/subscription).
            *   "Speak to Insight" (Premium):
                *   **User Action:** User clicks "Speak to Insight."
                *   **System Response:** Voice interface similar to entry creation opens. LLM personality says, "Hello, friend. What would you like to know about this insight?"
                *   **User Action:** User verbally asks follow-up questions about the insight.
                *   **System Response:** LLM responds verbally, maintaining conversational tone, providing further clarification or suggestions based on the insight.
*   **Success Metrics:** Time spent on entry detail page; engagement with "Similar Entries" feature; usage of "Regenerate Insight" or "Speak to Insight."
*   **Edge Cases/Error Handling:**
    *   **Entry Not Found:** "This star seems to have drifted away from the galaxy. Please return to the dashboard."
    *   **Insight Generation Failed:** "The cosmic alignment was off. Could not generate insight for this entry at this time." (For free tier, if quota is reached, a specific message like "No Insight: Free Limit Reached" is displayed).

**6. Subscription Management (Premium Upgrade)**
*   **User Goal:** Upgrade from a Free to a Premium subscription to unlock unlimited features.
*   **Trigger:** User clicks a "Go Premium" button (e.g., from Dashboard, when free insights run out, from Settings).
*   **Pre-conditions:** User has a Free account.
*   **Steps:**
    1.  **User Action:** User clicks "Go Premium" (or similar call to action).
    2.  **System Response:** Navigates to a "Premium Subscription" page.
        *   **UI/Screen Description (Wireframe Concept):**
            *   **Header:** "Unlock Your Full Cosmos" with a back button.
            *   **Value Proposition Section:** Clear, concise benefits of Premium subscription presented as visually appealing feature cards or a bulleted list. Examples: "Unlimited AI Insights," "Voice Journaling & Conversational Mode," "Choose Your Guiding Star (LLM Personalities)". Uses cosmic accents (glowing turquoise, warm magenta).
            *   **Pricing Options:** Two prominent, rounded glassmorphism cards for pricing:
                *   **Monthly Plan:** "$8/month" with "Subscribe Monthly" button.
                *   **Annual Plan:** "$80/year" (highlighting "Save $16!") with "Subscribe Annually" button.
            *   **Payment Gateway Integration:** An embedded Stripe form (iframe) for secure credit card details input.
            *   **Legal Links:** Small text links to Terms and Conditions, Privacy Policy below the payment section.
            *   **Overall Aesthetic:** Retains the dark cosmic theme, but with a more vibrant, inviting glow to emphasize the "premium" experience.
        *   **Interaction Patterns:**
            *   Users select their preferred plan by clicking the corresponding button.
            *   The embedded Stripe form allows secure input of payment information.
            *   Clicking "Subscribe Now" initiates the payment process.
    3.  **User Action:** User selects a plan (monthly/annual) and enters payment details via the secure Stripe form.
    4.  **User Action:** User clicks "Subscribe Now" (or similar button within the Stripe form).
    5.  **System Response (Backend - Stripe & Lunaria):**
        *   Stripe processes the payment.
        *   If payment is successful, the Lunaria backend updates the user's account status to "Premium."
        *   Optionally, triggers background processes to generate insights for any previous entries that were skipped due to the free quota.
        *   Redirects the user back to the Dashboard or a "Welcome to Premium" confirmation page.
        *   **UI/Screen Description (Dashboard after upgrade):** A "Welcome to Premium, Cosmic Explorer!" banner or modal briefly appears. The "New Entry" button now defaults to the conversational mode. All "Go Premium" CTAs are removed or replaced with "Manage Subscription" links in settings. Existing entries that previously lacked insights now display "Generating Insight..." or show their newly generated insights.
*   **Success Metrics:** Premium conversion rate; retention rate for Premium subscribers.
*   **Edge Cases/Error Handling:**
    *   **Payment Failure:** An error message from Stripe is displayed (e.g., "Payment failed. Please check your card details or try another method.")
    *   **Backend Update Failure:** "An celestial disturbance occurred during your upgrade. Your payment may have gone through, but your Premium status isn't active. Please contact support immediately."

**7. Settings - LLM Choice**
*   **User Goal:** Customize the AI model used for insights (e.g., change "personality" of the AI).
*   **Trigger:** User clicks on their user avatar/profile icon or a "Settings" link from the Dashboard.
*   **Pre-conditions:** User is logged in.
*   **Steps:**
    1.  **User Action:** User clicks the Profile/Settings icon.
    2.  **System Response:** Navigates to the "Settings" page.
        *   **UI/Screen Description (Wireframe Concept):**
            *   **Header:** "Your Personal Cosmos Settings" with a back button.
            *   **Navigation Tabs/Sidebar:** Tabs or a left-hand navigation menu for different setting categories (e.g., "Account", "Notifications", "AI Personalities", "Subscription", "Privacy").
            *   **"AI Personalities" Section (Selected by default or user navigates to it):**
                *   **Headline:** "Choose Your Guiding Star"
                *   **LLM Model Options (Interactive Cards/Radio Buttons):**
                    *   **"The Sage" (GPT):** Card with description: "Offers wise, deeply analytical, and comprehensive insights. Your steadfast guide for profound understanding."
                    *   **"The Dreamer" (Claude):** Card with description: "Provides gentle, empathetic, and subtly poetic reflections. A comforting presence for your inner world."
                    *   **"The Explorer" (Gemini):** Card with description: "Delivers curious, dynamic, and multi-faceted perspectives. Always seeking new pathways for growth."
                    *   Each card highlights the associated LLM and offers a "Select" button or acts as a radio button.
                *   **Note on Premium/Free Tier:** Small text below the options: "Premium subscribers can switch between personalities at any time. Free users receive insights from 'The Sage' by default (or current default)."
                *   **"Save Changes" Button:** A glowing button to confirm the selection.
            *   **Overall Aesthetic:** Clean, organized layout with glassmorphism panels. Consistent cosmic color palette and typography.
        *   **Interaction Patterns:**
            *   User clicks on the card/radio button of their desired LLM personality.
            *   The "Save Changes" button becomes active upon selection change.
            *   Clicking "Save Changes" applies the preference.
    3.  **User Action:** User selects a different LLM personality (e.g., "The Dreamer").
    4.  **User Action:** User clicks "Save Changes."
    5.  **System Response (Backend & Frontend):**
        *   Updates the user's preferred LLM setting in their user profile in the database.
        *   Displays a brief, non-intrusive confirmation toast message: "Your guiding star has been updated!"
        *   Future AI insights (for new entries and regeneration) will now be generated using the newly selected LLM personality.
*   **Success Metrics:** Number of users who customize their LLM choice; usage of different LLM personalities over time.
*   **Edge Cases/Error Handling:**
    *   **Save Error:** "Failed to update your guiding star. An unknown cosmic force intervened. Please try again."

## Styling Guidelines
STYLING

1. DESIGN SYSTEM PRINCIPLES

**1.1. Core Aesthetic: Celestial Dreamscape**
The overarching design principle for Lunaria is to create an immersive, dreamy, and introspective experience. Users should feel as though they are entering a tranquil, nocturnal space, enveloped by stars and cosmic phenomena. The visual language aims to evoke calm, curiosity, and a sense of being understood within a vast, comforting universe.

**1.2. Emotional Tone**
Calm, intuitive, guiding, reflective, gentle, and ethereal. The design should feel both technologically advanced and deeply personal, like a wise, soft-spoken friend. It avoids harshness, overly bright elements, or jarring transitions.

**1.3. User Experience**
Seamless navigation with smooth transitions, intuitive interactions, and visual cues that enhance the narrative of a personal celestial journey. Elements should feel responsive and alive through subtle animations and micro-interactions, reflecting the "inner weather" concept.

**1.4. Accessibility**
While embracing dark themes and subtle glows, sufficient contrast ratios will be maintained for readability. Typography choices prioritize legibility, and interactive elements are clearly discernible and reachable.

2. COLOR PALETTE

Lunaria's color palette draws inspiration from the night sky, deep space, and ethereal phenomena like auroras. It primarily consists of deep, immersive tones accented by glowing, otherworldly hues.

**2.1. Primary & Background Colors (Deep & Immersive)**
*   **Midnight Blue:** ` #0A0A2A` - The foundational dark background, creating the depth of space.
*   **Deep Indigo:** ` #2A1B50` - Used for slightly lighter backgrounds, cards, and subtle layering.
*   **Cosmic Purple:** ` #4A2E70` - For prominent sections, header backgrounds, or gradient starts.

**2.2. Accent & Highlight Colors (Ethereal & Glowing)**
*   **Glowing Turquoise:** ` #4DE6FF` - For interactive elements, active states, important call-to-actions, and subtle glows.
*   **Warm Magenta:** ` #FF4DAA` - For secondary accents, highlights, and emotional resonance in charts.
*   **Gold Highlights:** ` #FFD700` - Used sparingly for premium features, key insights, or delicate UI embellishments (e.g., star icons).

**2.3. Gradients**
Ethereal gradients are crucial to the Lunaria aesthetic. These will subtly shift, mimicking aurora borealis, drifting clouds, or distant nebulae. Examples include:
*   `linear-gradient(135deg, #2A1B50, #4A2E70)` for card backgrounds.
*   `radial-gradient(circle, #4DE6FF 0%, #0A0A2A 100%)` for background accents.
*   **Dynamic Gradients:** Subtle, slow-moving background gradients that provide a sense of depth and movement, enhancing the "dreamy" feel without distracting.

**2.4. Textures**
*   **Subtle Grain:** A very fine, almost imperceptible grain texture can be applied to darker backgrounds or panels to add depth and prevent a flat appearance.
*   **Sparkle/Dusting:** Minimalistic, animated star or cosmic dust effects can be used in backgrounds or on hover states of certain elements to enhance the celestial theme.

3. TYPOGRAPHY

Typography in Lunaria balances elegance with readability, contributing to the whimsical yet grounded feel of the app.

**3.1. Headings (H1, H2, H3)**
*   **Fonts:** `Playfair Display` or `Cormorant Garamond`
*   **Purpose:** Used for primary titles, section headings, significant quotes, and key insights. These elegant serifs provide a touch of timelessness and whimsy, evoking a sense of ancient wisdom or deep contemplation.
*   **Styling:** Generous line-height and letter-spacing for breathability. Can incorporate subtle text-shadows or gradients for a "glowing" effect on important titles.

**3.2. Body Text (Paragraphs, Descriptions, Labels)**
*   **Fonts:** `Poppins` or `Inter`
*   **Purpose:** For all general body text, user inputs, detailed descriptions, AI insights, and UI labels. These soft, rounded sans-serifs ensure high readability across various screen sizes and provide a friendly, approachable tone.
*   **Styling:** Optimal line-height for comfort. Color contrast against dark backgrounds must meet accessibility standards.

**3.3. Special Text Styles**
*   **Whispered Prompts:** Italicized text with slightly lower opacity (e.g., `opacity: 0.7`) will be used for guiding questions, subtle AI prompts, or parenthetical remarks. This mimics a soft, intimate whisper, aligning with the friend-like conversational mode.
*   **Highlight Text:** Use `Glowing Turquoise` or `Warm Magenta` for emphasis within body text, such as keywords in insights or interactive links.

4. UI/UX PRINCIPLES

**4.1. Overall UI Philosophy**
Intuitive and non-intrusive. The UI serves as a window into the user's inner world, framed by a cosmic aesthetic. It should feel responsive, alive, and gently guide the user through their reflective journey.

**4.2. Element Styling**
*   **Rounded Corners:** A consistent `12-16px` border-radius will be applied to almost all UI elements: cards, buttons, input fields, modals, and image containers. This softness enhances the dreamy, approachable feel.
*   **Glassmorphism Panels:** Core content areas, insight cards, and input modules will utilize a glassmorphism effect. This involves:
    *   `backdrop-filter: blur(10-20px)`: To create a frosted glass effect.
    *   `background-color: rgba(XXX, XXX, XXX, 0.1-0.3)`: Subtle transparency.
    *   Soft, thin borders: Often with a subtle gradient or inner shadow that mimics a light source from above or behind the element.
    *   Soft glows: A subtle outer shadow or `box-shadow` with a light color (`Glowing Turquoise` or `Warm Magenta`) to make panels appear to float and subtly glow.

**4.3. Animations & Transitions**
*   **Smooth Transitions:** Page transitions (e.g., dashboard to recording detail, or between guided prompts) will employ gentle `fade`, `blur`, or `parallax` effects. These should be smooth and deliberate, contributing to the sense of drifting through space.
*   **Micro-interactions:**
    *   **Twinkling Stars:** Subtle background animations of twinkling stars or cosmic dust for loading states, hover effects on navigation elements, or as a continuous, ambient background detail.
    *   **Soft Pulsing Highlights:** On new notifications, pending AI insights, or active selections, elements will gently pulse with a soft glow, drawing attention without being jarring.
    *   **Button Hovers:** Buttons will subtly increase their glow or shift their gradient on hover, providing tactile feedback.

**4.4. Layout & Spacing**
*   **Generous Whitespace (Darkspace):** Ample negative space (dark space) will be used to ensure elements don't feel cluttered, allowing them to "breathe" and enhancing the sense of vastness and calm.
*   **Modular Design:** Content will be presented in digestible, distinct modules (e.g., summary box, insight box, advice box) within the dashboard, each adopting the rounded corner and glassmorphism styling.

**4.5. Imagery & Icons**
*   **Abstract Cosmic Imagery:** Backgrounds or large hero sections may feature abstract nebula designs, star fields, or moon phases, rendered with the specified color palette. Imagery will be subtle and non-distracting.
*   **Minimalist Icons:** Icons will be line-based or subtly filled, aligning with the overall soft aesthetic. They may feature a slight gradient or inner glow to match the UI elements.

**4.6. Input Fields & Buttons**
*   **Input Fields:** Will have dark, transparent backgrounds with `rounded corners`. On focus, a subtle `glowing border` (e.g., `Glowing Turquoise`) will appear, indicating active input.
*   **Buttons:** Softly glowing, `rounded` buttons with `gradient fills` (e.g., from `Cosmic Purple` to `Deep Indigo`) and `Glowing Turquoise` accents. Call-to-action buttons will be prominent but blend seamlessly with the aesthetic.

**4.7. Data Visualization (Graphs & Charts)**
*   Mood analysis, trend identification, and pattern recognition will be displayed using clean, minimalist graphs and charts. Lines and fills will utilize the `Accent & Highlight Colors` (`Glowing Turquoise`, `Warm Magenta`, `Gold Highlights`) against the `Deep Indigo` or `Midnight Blue` backgrounds, ensuring clarity and an ethereal feel.
*   Interactive elements on charts will also feature `soft glows` on hover.
