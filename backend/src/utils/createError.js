const createError = (message, status = 500) => {
  const error = new Error(message);
  error.status = status;
  error.isOperational = true;
  return error;
};

module.exports = createError;
