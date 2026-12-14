// controllers/tienda.controllers.js
// Procesa las peticiones de la tienda apoyándose en jsonStoreSyncCamisetas.js

var tiendaStore = require('../jsonStoreSyncCamisetas');

// Credenciales fijas del administrador para las acciones de gestión (HU10-HU11)
var ADMIN_USER = 'admin';
var ADMIN_PASS = 'admin';

// HU1: Página de inicio mostrando las camisetas en oferta
function mostrarInicio(req, res) {
  // Obtenemos todas las camisetas y filtramos solo las que tienen oferta activa
  var todas = tiendaStore.getAll();
  var ofertas = todas.filter(function (item) {
    return item.oferta === true;
  });

  res.render('index', {
    titulo: 'Camisetas en oferta',
    camisetas: ofertas
  });
}

// HU2, HU3 y HU9: Listado por estilo con colores disponibles de ese estilo y error si no existe
function mostrarEstilo(req, res) {
  var estiloParam = req.params.estilo;
  var colorSeleccionado = req.query.color || '';

  // Obtenemos las camisetas del estilo solicitado (comparando sin distinguir mayúsculas)
  var camisetasEstilo = tiendaStore.getAll().filter(function (item) {
    return String(item.estilo).toLowerCase() === String(estiloParam).toLowerCase();
  });

  // HU9: Si el estilo no tiene camisetas o no existe, mostramos mensaje de error claro
  if (camisetasEstilo.length === 0) {
    res.status(404);
    return res.render('error', {
      titulo: 'Estilo no encontrado',
      mensaje: 'No existe el estilo "' + estiloParam + '" o no tiene camisetas disponibles.'
    });
  }

  // HU3: Extraemos solo los colores que existen realmente dentro de este estilo
  var coloresDisponibles = new Set(
    camisetasEstilo.map(function (item) {
      return item.color;
    })
  );

  // Si se elige un color válido del filtro, filtramos sobre las camisetas de este estilo
  var camisetasMostradas = camisetasEstilo;
  if (colorSeleccionado && colorSeleccionado !== 'todos') {
    camisetasMostradas = camisetasEstilo.filter(function (item) {
      return String(item.color).toLowerCase() === String(colorSeleccionado).toLowerCase();
    });
  }

  // Capitalizamos el nombre del estilo para mostrarlo bonito en el título (ej: "Estilo vintage")
  var nombreEstilo = estiloParam.charAt(0).toUpperCase() + estiloParam.slice(1);

  res.render('estilo', {
    titulo: 'Estilo ' + nombreEstilo,
    estilo: estiloParam,
    colores: coloresDisponibles,
    colorSeleccionado: colorSeleccionado,
    camisetas: camisetasMostradas
  });
}

// HU4, HU5, HU6, HU7 y HU9: Ficha detallada de una camiseta
function mostrarDetalle(req, res) {
  var id = req.params.id;
  var camiseta = tiendaStore.getById(id);

  // HU9: Si no existe la camiseta con ese id, renderizamos error claro
  if (!camiseta) {
    res.status(404);
    return res.render('error', {
      titulo: 'Camiseta no encontrada',
      mensaje: 'No hemos encontrado ninguna camiseta con el identificador "' + id + '".'
    });
  }

  res.render('detalle', {
    titulo: camiseta.nombre,
    camiseta: camiseta
  });
}

// HU8: Página "Sobre nosotros" con información de la marca
function mostrarNosotros(req, res) {
  res.render('nosotros', {
    titulo: 'Sobre nosotros'
  });
}

// HU10: Muestra el formulario de acceso para el administrador
function mostrarLogin(req, res) {
  res.render('login', {
    titulo: 'Acceso administrador',
    errorCredenciales: null
  });
}

// HU10 y HU11: Valida usuario y contraseña; avisa si son incorrectas
function procesarLogin(req, res) {
  var usuario = req.body.usuario;
  var password = req.body.password;

  if (usuario === ADMIN_USER && password === ADMIN_PASS) {
    req.session.logged = true;
    req.session.usuario = usuario;
    return res.redirect('/');
  }

  // HU11: Mostramos aviso claro cuando las credenciales no coinciden
  return res.status(401).render('login', {
    titulo: 'Acceso administrador',
    errorCredenciales: 'Credenciales incorrectas'
  });
}

// HU12: Cierra la sesión del administrador y vuelve al inicio
function cerrarSesion(req, res) {
  if (!req.session) {
    return res.redirect('/');
  }

  req.session.destroy(function () {
    res.redirect('/');
  });
}

// HU13, HU14 y HU15: Elimina una camiseta (protegida con Auth en la ruta) y vuelve al inicio
function eliminarCamiseta(req, res) {
  // Doble comprobación de seguridad por si se invoca directamente el controlador
  if (!req.session || !req.session.logged) {
    return res.redirect('/login');
  }

  var id = req.params.id || req.body.id;
  tiendaStore.remove(id);

  // HU14: Tras eliminar, volvemos a la página de inicio para seguir gestionando la tienda
  return res.redirect('/');
}

module.exports = {
  mostrarInicio: mostrarInicio,
  mostrarEstilo: mostrarEstilo,
  mostrarDetalle: mostrarDetalle,
  mostrarNosotros: mostrarNosotros,
  mostrarLogin: mostrarLogin,
  procesarLogin: procesarLogin,
  cerrarSesion: cerrarSesion,
  eliminarCamiseta: eliminarCamiseta
};
