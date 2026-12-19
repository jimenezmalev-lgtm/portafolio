const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');

menuBtn.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  menuBtn.setAttribute('aria-expanded', String(abierto));
});
menu.querySelectorAll('a').forEach(enlace => {
  enlace.addEventListener('click', () => {
    menu.classList.remove('abierto');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

const filtros = document.querySelectorAll('.filtro');
const tarjetas = document.querySelectorAll('.tarjeta');

filtros.forEach(boton => {
  boton.addEventListener('click', () => {
    filtros.forEach(b => b.classList.remove('activo'));
    boton.classList.add('activo');
    const categoria = boton.dataset.filtro;
    tarjetas.forEach(t => {
      t.hidden = categoria !== 'todos' && t.dataset.categoria !== categoria;
    });
  });
});

const formulario = document.getElementById('formContacto');
const estado = document.getElementById('estado');

function validarCampo(campo, mensajeError, error) {
  const valido = campo.value.trim() !== '' && campo.checkValidity();
  campo.classList.toggle('invalido', !valido);
  error.textContent = valido ? '' : mensajeError;
  return valido;
}

formulario.addEventListener('submit', evento => {
  evento.preventDefault();
  const okNombre = validarCampo(formulario.nombre, 'Escribe tu nombre.', document.getElementById('errNombre'));
  const okCorreo = validarCampo(formulario.correo, 'Escribe un correo válido.', document.getElementById('errCorreo'));
  const okMensaje = validarCampo(formulario.mensaje, 'Escribe un mensaje.', document.getElementById('errMensaje'));
  if (okNombre && okCorreo && okMensaje) {
    estado.textContent = 'Mensaje listo para enviar. Gracias por escribir.';
    formulario.reset();
  } else {
    estado.textContent = '';
  }
});
