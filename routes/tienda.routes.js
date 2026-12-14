// routes/tienda.routes.js
// Define las rutas públicas y protegidas de CamisetasShop

var express = require('express');
var router = express.Router();

// Importamos el controlador de la tienda y el middleware de autenticación
var tiendaController = require('../controllers/tienda.controllers');
var Auth = require('../middleware/auth');

// ---------------------------------------------------------------
// Rutas públicas (visitante)
// ---------------------------------------------------------------

// HU1: Página de inicio con las camisetas en oferta
router.get('/', tiendaController.mostrarInicio);

// HU2, HU3 y HU9: Listado de camisetas por estilo y filtro de color
router.get('/estilo/:estilo', tiendaController.mostrarEstilo);

// HU4, HU5, HU6, HU7 y HU9: Ficha detallada de una camiseta concreta
router.get('/camiseta/:id', tiendaController.mostrarDetalle);

// HU8: Página informativa "Sobre nosotros"
router.get('/sobre-nosotros', tiendaController.mostrarNosotros);

// HU10 y HU11: Formulario y envío de inicio de sesión del administrador
router.get('/login', tiendaController.mostrarLogin);
router.post('/login', tiendaController.procesarLogin);

// HU12: Cierre de sesión desde el menú
router.get('/logout', tiendaController.cerrarSesion);

// ---------------------------------------------------------------
// Rutas protegidas (administrador)
// ---------------------------------------------------------------

// HU13, HU14 y HU15: Elimina una camiseta por su id (solo si hay sesión iniciada)
router.post('/camiseta/:id/eliminar', Auth, tiendaController.eliminarCamiseta);

module.exports = router;
