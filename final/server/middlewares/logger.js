function requestLogger(req, res, next) {
  // Record request start time
  const start = Date.now();

  // Run when response has finished
  res.on("finish", () => {
    const duration = Date.now() - start;

    console.log(req.method, req.originalUrl, res.statusCode, duration + "ms");
  });

  next();
}

module.exports = requestLogger;
