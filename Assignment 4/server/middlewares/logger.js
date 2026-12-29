// Custom middleware: logs each incoming HTTP request.
module.exports = function requestLogger(req, res, next) {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
};
