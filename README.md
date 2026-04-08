# Schmooze Media - AI Startup Idea Validator

A production-grade MVP that allows users to submit startup ideas and receive AI-generated validation reports using Google Gemini.

## Features
- JWT-based authentication
- Secure password hashing with bcrypt
- AI-driven market analysis, risk assessment, and profitability scoring using Gemini 1.5 Flash
- Modern SaaS dashboard with metric cards
- Persistent storage for all ideas and reports

## Setup Instructions

### Backend Setup
1. Navigate to `/server`
2. Run `npm install`
3. Create a `.env` file based on `.env.example`:
   ```
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   GEMINI_API_KEY=your_gemini_api_key
   ```
4. Run `npm start` (or `node server.js`)

### Frontend Setup
1. Navigate to `/client`
2. Run `npm install`
3. Create a `.env` file based on `.env.example`:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```
4. Run `npm run dev`

## AI Prompt Used

> "You are an expert startup consultant. Analyze the given startup idea and return a structured JSON object with the fields: problem, customer, market, competitor, tech_stack, risk_level, profitability_score, justification. Rules: Keep answers concise and realistic. 'competitor' should contain exactly 3 competitors with one-line differentiation each. 'tech_stack' should be 4–6 practical technologies for MVP. 'profitability_score' must be an integer between 0–100. Return ONLY valid JSON with no markdown, no backticks, no explanation. Input: { title: '<idea title>', description: '<idea description>' }"

## Architecture Decisions

1. **Monolithic Backend with Service Pattern**: Chose Node.js/Express for rapid development and reliability. The `aiService` is separated to encapsulate API calls to Google Gemini, making the controller cleaner and easier to maintain.
2. **Component-Based Frontend**: Used React with the Context API for state management. This ensures that the authentication state is globally accessible without the overhead of Redux or complicated props drilling.
3. **Utility-First Styling**: Tailwind CSS was selected to achieve a premium, custom UI without the bloat of external component libraries. This allowed for precise control over the Schmooze Media brand identity (Deep Navy and Electric Indigo).
4. **Security First**: Implemented industry-standard bcrypt hashing for passwords and JWT for stateless authentication, ensuring user data privacy and secure API access.
