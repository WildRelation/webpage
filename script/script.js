const formulario = document.querySelector('.formulario-contacto');

formulario.addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('mensaje-exito').classList.remove('oculto');
    document.getElementById('mensaje-exito').classList.add('visible');
});