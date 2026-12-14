// middleware/auth.js
// Comprueba que el administrador tenga sesión iniciada antes de acceder a rutas protegidas
function Auth(req, res, next) {
    // Si existe la sesión y está marcada como iniciada, continuamos hacia la ruta
    if (req.session && req.session.logged) {
      return next();
    }
  
    // Si no ha iniciado sesión, redirigimos al formulario de login
    return res.redirect('/login');
  }
  
  module.exports = Auth;