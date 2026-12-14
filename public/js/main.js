// public/js/main.js
// Interacciones en cliente: galería de miniaturas en detalle (HU6) y filtro por color en estilos (HU3)

document.addEventListener('DOMContentLoaded', function () {
    // HU6: Cambio de imagen principal al pulsar una miniatura sin recargar la página
    var imagenPrincipal = document.getElementById('imagenPrincipal');
    var botonesMiniatura = document.querySelectorAll('.miniatura-btn');
  
    if (imagenPrincipal && botonesMiniatura.length > 0) {
      botonesMiniatura.forEach(function (boton) {
        boton.addEventListener('click', function () {
          var nuevaRuta = boton.getAttribute('data-img');
          if (!nuevaRuta) {
            return;
          }
  
          imagenPrincipal.setAttribute('src', nuevaRuta);
  
          botonesMiniatura.forEach(function (b) {
            b.classList.remove('activa');
          });
          boton.classList.add('activa');
        });
      });
    }
  
    // HU3: Filtrado por color dentro del estilo actual al cambiar el desplegable
    var selectorColor = document.getElementById('filtroColor');
    if (selectorColor) {
      selectorColor.addEventListener('change', function () {
        var colorElegido = selectorColor.value;
        var urlActual = new URL(window.location.href);
  
        if (!colorElegido || colorElegido === 'todos') {
          urlActual.searchParams.delete('color');
        } else {
          urlActual.searchParams.set('color', colorElegido);
        }
  
        window.location.href = urlActual.pathname + urlActual.search;
      });
    }
  });