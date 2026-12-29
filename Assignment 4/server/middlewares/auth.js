// Protects pages and API routes that require a signed-in customer.
function requireAuth(req, res, next) {
  if (!req.session.user) {
    if (req.originalUrl.startsWith('/api/')) {
      return res.status(401).json({ message: 'Please log in to continue.' });
    }
    return res.redirect('/login');
  }
  next();
}

module.exports = { requireAuth };
