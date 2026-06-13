const User = require('../models/User');

const findByEmail = (email) => User.findOne({ email }).select('+password');

const findById = (id) => User.findById(id);

const create = (userData) => User.create(userData);

const updateById = (id, updateData) =>
  User.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });

const deleteById = (id) => User.findByIdAndDelete(id);

module.exports = {
  findByEmail,
  findById,
  create,
  updateById,
  deleteById,
};
