const form = document.getElementById('contactForm');
const alerta = document.getElementById('alerta');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const datos = Object.fromEntries(new FormData(form).entries());

  try {
    const respuesta = await fetch('/api/contacto', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
    const resultado = await respuesta.json();
    alerta.innerHTML = `<div class="alert ${respuesta.ok ? 'alert-success' : 'alert-danger'}">${resultado.mensaje}</div>`;
    if (respuesta.ok) form.reset();
  } catch (error) {
    alerta.innerHTML = '<div class="alert alert-danger">No fue posible conectar con el servidor.</div>';
  }
});
