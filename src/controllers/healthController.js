// Returns a simple response so we can verify the API is running.
const getHealth = (_req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Media Tracker API is running',
    timestamp: new Date().toISOString(),
  });
};

module.exports = {
  getHealth,
};
