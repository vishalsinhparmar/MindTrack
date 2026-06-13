require('dotenv').config();

const env = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/wellness-tracker',
  jwtSecret: process.env.JWT_SECRET || 'change-this-development-secret',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  nodeEnv: process.env.NODE_ENV || 'development',
  openaiApiKey: process.env.OPENAI_API_KEY || '',
  openaiModel: process.env.OPENAI_MODEL || 'gpt-5.2',
  aiScoringMode: process.env.AI_SCORING_MODE || 'fallback',
};

module.exports = env;
