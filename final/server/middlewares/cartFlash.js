function cartFlash(req, res, next) {
  // Get cart from session
  const cart = req.session.cart || [];

  // Calculate total quantity of all products
  res.locals.cartCount = cart.reduce((total, item) => total + item.qty, 0);

  // Get flash messages
  res.locals.flash = {
    success: req.flash("success"),
    error: req.flash("error"),
  };

  next();
}

module.exports = cartFlash;
