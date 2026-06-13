// Converts unknown routes into a consistent 404 error response.
const notFound = (_req, _res, next) => {
  const error = new Error('Route not found');
  error.statusCode = 404;
  next(error);
};

module.exports = notFound;
