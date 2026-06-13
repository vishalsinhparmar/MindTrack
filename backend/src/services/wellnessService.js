const wellnessEntryRepository = require('../repositories/WellnessEntryRepository');
const { analyzeWellnessWithAi } = require('./aiWellnessService');
const { buildWellnessScores } = require('./wellnessScoringService');
const createError = require('../utils/createError');

const assertEntryOwner = (entry, userId) => {
  if (!entry) {
    throw createError('Wellness entry not found', 404);
  }

  if (entry.userId.toString() !== userId.toString()) {
    throw createError('Access denied', 403);
  }
};

const createEntry = (userId, entryData) =>
  wellnessEntryRepository.create({
    userId,
    ...entryData,
  });

const getEntryById = async (entryId, userId) => {
  const entry = await wellnessEntryRepository.findById(entryId);
  assertEntryOwner(entry, userId);
  return entry;
};

const getUserEntries = (userId, options = {}) =>
  wellnessEntryRepository.findByUserId(userId, options);

const getUserEntriesLastNDays = (userId, days = 7) =>
  wellnessEntryRepository.findByUserIdLastNDays(userId, days);

const updateEntry = async (entryId, userId, updateData) => {
  const entry = await wellnessEntryRepository.findById(entryId);
  assertEntryOwner(entry, userId);

  return wellnessEntryRepository.updateById(entryId, updateData);
};

const deleteEntry = async (entryId, userId) => {
  const entry = await wellnessEntryRepository.findById(entryId);
  assertEntryOwner(entry, userId);

  await wellnessEntryRepository.deleteById(entryId);
  return { message: 'Entry deleted successfully' };
};

const getLatestEntry = (userId) => wellnessEntryRepository.getLatestByUserId(userId);

const getWellnessStats = async (userId, days = 7) => {
  const entries = await wellnessEntryRepository.findByUserIdLastNDays(userId, days);

  if (entries.length === 0) {
    return {
      averageMood: 0,
      averageStress: 0,
      averageSleep: 0,
      averageStudy: 0,
      totalEntries: 0,
    };
  }

  const totals = entries.reduce(
    (acc, entry) => ({
      mood: acc.mood + entry.mood,
      stress: acc.stress + entry.stressLevel,
      sleep: acc.sleep + entry.sleepHours,
      study: acc.study + entry.studyHours,
    }),
    { mood: 0, stress: 0, sleep: 0, study: 0 }
  );

  return {
    averageMood: Number((totals.mood / entries.length).toFixed(1)),
    averageStress: Number((totals.stress / entries.length).toFixed(1)),
    averageSleep: Number((totals.sleep / entries.length).toFixed(1)),
    averageStudy: Number((totals.study / entries.length).toFixed(1)),
    totalEntries: entries.length,
  };
};

const getWellnessScores = async (userId, days = 30) => {
  const entries = await wellnessEntryRepository.findByUserIdLastNDays(userId, days);
  const baselineScores = buildWellnessScores(entries);
  return analyzeWellnessWithAi(entries, baselineScores);
};

module.exports = {
  createEntry,
  getEntryById,
  getUserEntries,
  getUserEntriesLastNDays,
  updateEntry,
  deleteEntry,
  getLatestEntry,
  getWellnessStats,
  getWellnessScores,
};
