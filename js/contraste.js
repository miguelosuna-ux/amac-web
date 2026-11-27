// Modo alto contraste (extra). El sitio funciona igual sin JavaScript;
// esto solo agrega/quita la clase .alto-contraste y la recuerda.
(function () {
  var raiz = document.documentElement;
  var boton = document.querySelector('.boton-contraste');

  function aplicar(activo) {
    raiz.classList.toggle('alto-contraste', activo);
    if (boton) {
      boton.setAttribute('aria-pressed', String(activo));
    }
  }

  var guardado = false;
  try {
    guardado = localStorage.getItem('amac-contraste') === '1';
  } catch (e) { /* sin almacenamiento: no pasa nada */ }
  aplicar(guardado);

  if (boton) {
    boton.addEventListener('click', function () {
      var activo = !raiz.classList.contains('alto-contraste');
      aplicar(activo);
      try {
        localStorage.setItem('amac-contraste', activo ? '1' : '0');
      } catch (e) { /* ignorar */ }
    });
  }
})();
