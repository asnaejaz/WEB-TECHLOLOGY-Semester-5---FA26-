module.exports = function exposeUser(req, res, next) {
  res.locals.currentUser = req.session.user || null;
  next();
};
