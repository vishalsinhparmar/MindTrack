const userRepository = require('../repositories/UserRepository');
const { generateToken } = require('../utils/jwtUtils');
const createError = require('../utils/createError');

const register = async (userData) => {
  const existingUser = await userRepository.findByEmail(userData.email);

  if (existingUser) {
    throw createError('Email already registered', 409);
  }

  const user = await userRepository.create(userData);
  const token = generateToken(user._id);

  return {
    user,
    token,
  };
};

const login = async (email, password) => {
  const user = await userRepository.findByEmail(email);

  if (!user) {
    throw createError('Invalid credentials', 401);
  }

  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    throw createError('Invalid credentials', 401);
  }

  const token = generateToken(user._id);

  return {
    user,
    token,
  };
};

const getUserById = async (userId) => {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw createError('User not found', 404);
  }

  return user;
};

module.exports = {
  register,
  login,
  getUserById,
};
