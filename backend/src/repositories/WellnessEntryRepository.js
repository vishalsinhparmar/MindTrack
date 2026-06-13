const WellnessEntry = require('../models/WellnessEntry');

const create = (entryData) => WellnessEntry.create(entryData);

const findById = (id) => WellnessEntry.findById(id);

const findByUserId = (userId, options = {}) => {
  const { limit = 30, skip = 0, sort = { createdAt: -1 } } = options;

  return WellnessEntry.find({ userId })
    .sort(sort)
    .limit(limit)
    .skip(skip);
};

const findByUserIdAndDateRange = (userId, startDate, endDate) =>
  WellnessEntry.find({
    userId,
    createdAt: {
      $gte: startDate,
      $lte: endDate,
    },
  }).sort({ createdAt: -1 });

const findByUserIdLastNDays = (userId, days = 7) => {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  return WellnessEntry.find({
    userId,
    createdAt: { $gte: startDate },
  }).sort({ createdAt: -1 });
};

const updateById = (id, updateData) =>
  WellnessEntry.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });

const deleteById = (id) => WellnessEntry.findByIdAndDelete(id);

const deleteByUserId = (userId) => WellnessEntry.deleteMany({ userId });

const getLatestByUserId = (userId) => WellnessEntry.findOne({ userId }).sort({ createdAt: -1 });

module.exports = {
  create,
  findById,
  findByUserId,
  findByUserIdAndDateRange,
  findByUserIdLastNDays,
  updateById,
  deleteById,
  deleteByUserId,
  getLatestByUserId,
};
