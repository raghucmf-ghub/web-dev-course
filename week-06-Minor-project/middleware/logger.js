// Middleware to log incoming HTTP requests
const requestLogger = (req, res, next) => {
  const time = new Date().toLocaleTimeString();
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
};

module.exports = requestLogger;
