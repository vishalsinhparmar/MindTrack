const clamp = (value, min = 0, max = 100) => Math.min(Math.max(value, min), max);

const round = (value) => Number(value.toFixed(1));

const average = (values) => {
  if (!values.length) {
    return 0;
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length;
};

const standardDeviation = (values) => {
  if (values.length <= 1) {
    return 0;
  }

  const avg = average(values);
  const variance = average(values.map((value) => (value - avg) ** 2));
  return Math.sqrt(variance);
};

const countKeywords = (entries, keywords) => {
  const text = entries.map((entry) => entry.journal || '').join(' ').toLowerCase();
  return keywords.reduce((count, keyword) => count + (text.includes(keyword) ? 1 : 0), 0);
};

const getTrend = (entries, selector) => {
  if (entries.length < 2) {
    return 0;
  }

  const chronological = [...entries].reverse();
  const midpoint = Math.ceil(chronological.length / 2);
  const firstHalf = chronological.slice(0, midpoint);
  const secondHalf = chronological.slice(midpoint);

  if (!secondHalf.length) {
    return 0;
  }

  return average(secondHalf.map(selector)) - average(firstHalf.map(selector));
};

const buildScore = ({ key, label, score, insight, recommendation }) => ({
  key,
  label,
  score: round(clamp(score)),
  insight,
  recommendation,
});

const getScoreLevel = (score) => {
  if (score >= 80) return 'Strong';
  if (score >= 65) return 'Stable';
  if (score >= 45) return 'Needs attention';
  return 'High priority';
};

const buildWellnessScores = (entries) => {
  const totalEntries = entries.length;

  if (!totalEntries) {
    const emptyBreakdown = [
      ['moodStability', 'Mood Stability'],
      ['stressManagement', 'Stress Management'],
      ['sleepHealth', 'Sleep Health'],
      ['studyBalance', 'Study Balance'],
      ['burnoutRisk', 'Burnout Risk'],
      ['emotionalResilience', 'Emotional Resilience'],
    ].map(([key, label]) =>
      buildScore({
        key,
        label,
        score: 0,
        insight: 'Not enough check-in data is available to evaluate this area.',
        recommendation: 'Submit daily check-ins for at least a week to unlock reliable wellness scoring.',
      })
    );

    return {
      overallScore: 0,
      level: 'No data',
      dataWindow: { totalEntries, daysAnalyzed: 0 },
      breakdown: emptyBreakdown,
      insights: ['Your scoring engine is ready. Add check-ins to generate personalized analysis.'],
      recommendations: ['Start with one honest check-in today.'],
    };
  }

  const moods = entries.map((entry) => entry.mood);
  const stress = entries.map((entry) => entry.stressLevel);
  const sleep = entries.map((entry) => entry.sleepHours);
  const study = entries.map((entry) => entry.studyHours);
  const avgMood = average(moods);
  const avgStress = average(stress);
  const avgSleep = average(sleep);
  const avgStudy = average(study);
  const moodVariance = standardDeviation(moods);
  const stressTrend = getTrend(entries, (entry) => entry.stressLevel);
  const moodTrend = getTrend(entries, (entry) => entry.mood);
  const intenseStudyDays = entries.filter((entry) => entry.studyHours >= 10).length;
  const lowSleepDays = entries.filter((entry) => entry.sleepHours < 6).length;
  const highStressDays = entries.filter((entry) => entry.stressLevel >= 8).length;
  const positiveWords = countKeywords(entries, ['calm', 'better', 'confident', 'happy', 'progress', 'focused', 'good']);
  const riskWords = countKeywords(entries, ['tired', 'exhausted', 'burnout', 'nervous', 'anxious', 'panic', 'hopeless', 'failed']);

  const moodStability = buildScore({
    key: 'moodStability',
    label: 'Mood Stability',
    score: avgMood * 8 + (10 - moodVariance) * 2,
    insight: `Average mood is ${round(avgMood)}/10 with ${round(moodVariance)} points of variation across recent entries.`,
    recommendation:
      moodVariance > 2.5
        ? 'Use a short evening journal prompt to identify what causes the biggest mood swings.'
        : 'Keep the current reflection habit; your mood pattern is reasonably steady.',
  });

  const stressManagement = buildScore({
    key: 'stressManagement',
    label: 'Stress Management',
    score: (10 - avgStress) * 9 + (stressTrend <= 0 ? 10 : -8),
    insight: `Average stress is ${round(avgStress)}/10${stressTrend > 0 ? ' and is trending upward' : ' and is not increasing sharply'}.`,
    recommendation:
      avgStress >= 7
        ? 'Add two 10-minute decompression blocks after difficult study sessions.'
        : 'Maintain stress buffers around mock tests and revision blocks.',
  });

  const sleepHealth = buildScore({
    key: 'sleepHealth',
    label: 'Sleep Health',
    score: 100 - Math.abs(avgSleep - 7.5) * 12 - lowSleepDays * 5,
    insight: `Average sleep is ${round(avgSleep)} hours, with ${lowSleepDays} low-sleep day${lowSleepDays === 1 ? '' : 's'}.`,
    recommendation:
      avgSleep < 6.5
        ? 'Protect a fixed sleep window before adding more study hours; recovery is part of preparation.'
        : 'Your sleep duration is supporting recovery. Keep it consistent near exam days.',
  });

  const studyBalance = buildScore({
    key: 'studyBalance',
    label: 'Study Balance',
    score: 100 - Math.abs(avgStudy - 7.5) * 7 - intenseStudyDays * 4 - highStressDays * 2,
    insight: `Average study time is ${round(avgStudy)} hours, with ${intenseStudyDays} intense study day${intenseStudyDays === 1 ? '' : 's'}.`,
    recommendation:
      avgStudy > 9
        ? 'Split long study days into deeper blocks with real breaks to avoid false productivity.'
        : 'Keep study hours planned and measurable so effort does not quietly turn into overload.',
  });

  const burnoutRisk = buildScore({
    key: 'burnoutRisk',
    label: 'Burnout Risk',
    score: 100 - highStressDays * 8 - lowSleepDays * 7 - intenseStudyDays * 5 - riskWords * 4 + positiveWords * 2,
    insight: `${highStressDays} high-stress, ${lowSleepDays} low-sleep, and ${intenseStudyDays} intense-study days were detected.`,
    recommendation:
      highStressDays + lowSleepDays + intenseStudyDays >= 5
        ? 'Schedule a lighter recovery day and reduce late-night study before the next heavy session.'
        : 'Burnout indicators are controlled. Keep watching sleep and stress together.',
  });

  const emotionalResilience = buildScore({
    key: 'emotionalResilience',
    label: 'Emotional Resilience',
    score: avgMood * 6 + (10 - avgStress) * 3 + (moodTrend >= 0 ? 10 : 0) + positiveWords * 2 - riskWords * 2,
    insight: `Journal language shows ${positiveWords} positive signal${positiveWords === 1 ? '' : 's'} and ${riskWords} strain signal${riskWords === 1 ? '' : 's'}.`,
    recommendation:
      riskWords > positiveWords
        ? 'End journal entries with one controllable next step to rebuild agency after difficult days.'
        : 'Continue naming progress and effort in your journal; it supports resilience.',
  });

  const breakdown = [
    moodStability,
    stressManagement,
    sleepHealth,
    studyBalance,
    burnoutRisk,
    emotionalResilience,
  ];
  const overallScore = round(average(breakdown.map((item) => item.score)));
  const lowestScores = [...breakdown].sort((a, b) => a.score - b.score).slice(0, 2);

  return {
    overallScore,
    level: getScoreLevel(overallScore),
    dataWindow: {
      totalEntries,
      daysAnalyzed: totalEntries,
      averageMood: round(avgMood),
      averageStress: round(avgStress),
      averageSleep: round(avgSleep),
      averageStudy: round(avgStudy),
    },
    breakdown,
    insights: breakdown.map((item) => `${item.label}: ${item.insight}`),
    recommendations: lowestScores.map((item) => item.recommendation),
  };
};

module.exports = {
  buildWellnessScores,
};
