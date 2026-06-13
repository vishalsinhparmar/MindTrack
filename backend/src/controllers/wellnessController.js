const wellnessService = require('../services/wellnessService');

const toPositiveInteger = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
};

const createEntry = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const entry = await wellnessService.createEntry(userId, req.body);

    res.status(201).json({
      success: true,
      message: 'Wellness entry created successfully',
      data: entry,
    });
  } catch (error) {
    next(error);
  }
};

const getEntry = async (req, res, next) => {
  try {
    const entry = await wellnessService.getEntryById(req.params.id, req.user._id);

    res.status(200).json({
      success: true,
      data: entry,
    });
  } catch (error) {
    next(error);
  }
};

const getUserEntries = async (req, res, next) => {
  try {
    const entries = await wellnessService.getUserEntries(req.user._id, {
      limit: toPositiveInteger(req.query.limit, 30),
      skip: Math.max(Number.parseInt(req.query.skip || 0, 10), 0),
    });

    res.status(200).json({
      success: true,
      data: entries,
      count: entries.length,
    });
  } catch (error) {
    next(error);
  }
};

const getUserEntriesLastNDays = async (req, res, next) => {
  try {
    const days = toPositiveInteger(req.query.days, 7);
    const entries = await wellnessService.getUserEntriesLastNDays(req.user._id, days);

    res.status(200).json({
      success: true,
      data: entries,
      count: entries.length,
    });
  } catch (error) {
    next(error);
  }
};

const updateEntry = async (req, res, next) => {
  try {
    const updatedEntry = await wellnessService.updateEntry(req.params.id, req.user._id, req.body);

    res.status(200).json({
      success: true,
      message: 'Wellness entry updated successfully',
      data: updatedEntry,
    });
  } catch (error) {
    next(error);
  }
};

const deleteEntry = async (req, res, next) => {
  try {
    const result = await wellnessService.deleteEntry(req.params.id, req.user._id);

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

const getLatestEntry = async (req, res, next) => {
  try {
    const entry = await wellnessService.getLatestEntry(req.user._id);

    res.status(200).json({
      success: true,
      data: entry,
    });
  } catch (error) {
    next(error);
  }
};

const getWellnessStats = async (req, res, next) => {
  try {
    const days = toPositiveInteger(req.query.days, 7);
    const stats = await wellnessService.getWellnessStats(req.user._id, days);

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

const getWellnessScores = async (req, res, next) => {
  try {
    const days = toPositiveInteger(req.query.days, 30);
    const scores = await wellnessService.getWellnessScores(req.user._id, days);

    res.status(200).json({
      success: true,
      data: scores,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEntry,
  getEntry,
  getUserEntries,
  getUserEntriesLastNDays,
  updateEntry,
  deleteEntry,
  getLatestEntry,
  getWellnessStats,
  getWellnessScores,
};
