// app.js
// Configura la aplicación Express, plantillas EJS, sesiones, estáticos y manejo de errores

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session');

// Importamos las rutas y el módulo de datos síncrono proporcionado por el profesor
var tiendaRouter = require('./routes/tienda.routes');
var tiendaStore = require('./jsonStoreSyncCamisetas');

var app = express();

// Configuramos la carpeta de vistas y EJS como motor de plantillas
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middlewares estándar de logging, lectura de JSON/formularios y cookies
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Configuramos la sesión del administrador para proteger las acciones de borrado
app.use(session({
  secret: 'tienda-camisetas-secreto',
  resave: false,
  saveUninitialized: false
}));

// Exponemos sesión, estilos y colores globales a todas las vistas EJS
app.use(function (req, res, next) {
  res.locals.session = req.session;
  res.locals.estilos = tiendaStore.getDistinct('estilo');
  res.locals.coloresGlobales = tiendaStore.getColores();
  next();
});

// Servimos los archivos estáticos (css, js, img) desde la carpeta public
app.use(express.static(path.join(__dirname, 'public')));

// Registramos las rutas principales de la tienda
app.use('/', tiendaRouter);

// Captura rutas no encontradas y las envía al manejador de error 404
app.use(function (req, res, next) {
  next(createError(404));
});

// Manejador general de errores: renderiza views/error.ejs con mensaje claro
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error', {
    titulo: 'Página no encontrada',
    mensaje: err.status === 404
      ? 'La página o camiseta que buscas no existe.'
      : 'Ha ocurrido un error inesperado en la tienda.'
  });
});

module.exports = app;
