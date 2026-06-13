const OpenAI = require('openai');
const env = require('../config/env');

const isAiEnabled = () => Boolean(env.openaiApiKey) && env.aiScoringMode !== 'fallback';

const getClient = () => {
  if (!isAiEnabled()) {
    return null;
  }

  return new OpenAI({
    apiKey: env.openaiApiKey,
  });
};

const buildPromptPayload = (entries, baselineScores) => ({
  role: 'student_wellness_behavior_analyst',
  instruction:
    'Analyze competitive-exam student wellness behavior. Use check-in data and journal text to explain scores and recommend practical improvements. This is wellness coaching, not medical diagnosis.',
  requiredOutput: {
    overallScore: 'number 0-100',
    level: 'Strong | Stable | Needs attention | High priority | No data',
    breakdown:
      'array of exactly six objects with key, label, score, insight, recommendation for moodStability, stressManagement, sleepHealth, studyBalance, burnoutRisk, emotionalResilience',
    insights: 'array of concise behavior-based explanations',
    recommendations: 'array of practical student-focused actions',
  },
  baselineScores,
  entries: entries.map((entry) => ({
    mood: entry.mood,
    stressLevel: entry.stressLevel,
    sleepHours: entry.sleepHours,
    studyHours: entry.studyHours,
    journal: entry.journal,
    createdAt: entry.createdAt,
  })),
});

const parseJsonFromText = (text) => {
  const trimmed = text.trim();
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  return JSON.parse(jsonMatch ? jsonMatch[0] : trimmed);
};

const normalizeAiScores = (aiResult, fallbackScores) => {
  const fallbackByKey = Object.fromEntries(fallbackScores.breakdown.map((item) => [item.key, item]));
  const breakdown = fallbackScores.breakdown.map((fallbackItem) => {
    const aiItem = aiResult.breakdown?.find((item) => item.key === fallbackItem.key) || {};
    const score = Number(aiItem.score);

    return {
      key: fallbackItem.key,
      label: fallbackItem.label,
      score: Number.isFinite(score) ? Math.min(Math.max(Number(score.toFixed(1)), 0), 100) : fallbackItem.score,
      insight: aiItem.insight || fallbackByKey[fallbackItem.key].insight,
      recommendation: aiItem.recommendation || fallbackByKey[fallbackItem.key].recommendation,
    };
  });

  const overallScore = Number(aiResult.overallScore);

  return {
    ...fallbackScores,
    overallScore: Number.isFinite(overallScore)
      ? Math.min(Math.max(Number(overallScore.toFixed(1)), 0), 100)
      : fallbackScores.overallScore,
    level: aiResult.level || fallbackScores.level,
    breakdown,
    insights: Array.isArray(aiResult.insights) && aiResult.insights.length ? aiResult.insights : fallbackScores.insights,
    recommendations:
      Array.isArray(aiResult.recommendations) && aiResult.recommendations.length
        ? aiResult.recommendations
        : fallbackScores.recommendations,
    ai: {
      enabled: true,
      provider: 'openai',
      model: env.openaiModel,
    },
  };
};

const analyzeWellnessWithAi = async (entries, baselineScores) => {
  const client = getClient();

  if (!client || entries.length === 0) {
    return {
      ...baselineScores,
      ai: {
        enabled: false,
        provider: 'fallback',
        reason: entries.length === 0 ? 'No wellness entries available.' : 'OPENAI_API_KEY is not configured or AI_SCORING_MODE is fallback.',
      },
    };
  }

  try {
    const response = await client.responses.create({
      model: env.openaiModel,
      input: [
        {
          role: 'system',
          content:
            'You are a cautious AI wellness analyst for students preparing for competitive exams. Return only valid JSON. Do not diagnose medical conditions. Base every insight on the supplied data.',
        },
        {
          role: 'user',
          content: JSON.stringify(buildPromptPayload(entries, baselineScores)),
        },
      ],
    });

    const rawText = response.output_text || '';
    const aiResult = parseJsonFromText(rawText);
    return normalizeAiScores(aiResult, baselineScores);
  } catch (error) {
    return {
      ...baselineScores,
      ai: {
        enabled: false,
        provider: 'fallback',
        reason: `AI analysis failed: ${error.message}`,
      },
    };
  }
};

module.exports = {
  analyzeWellnessWithAi,
  isAiEnabled,
};
