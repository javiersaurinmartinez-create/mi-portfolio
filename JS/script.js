// Menu hamburguesa 
const button = document.querySelector('.menu-hamburguesa');
const nav = document.querySelector('.menu');

button.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Transición foto propia 
const foto = document.querySelector(".selfie");

foto.addEventListener("mouseenter", () => {
  foto.style.transform = "translateY(-10px)";
});

foto.addEventListener("mouseleave", () => {
  foto.style.transform = "translateY(0)";
});

//Fecha interactiva en footer
function actualizarFecha() {
  const fecha = new Date();

  const dia = fecha.getDate();
  const mes = fecha.getMonth() +1;
  const anio = fecha.getFullYear();
  const horas = fecha.getHours();
  const minutos = fecha.getMinutes().toString().padStart(2, "0");
  const formato = `${dia}/${mes}/${anio}/${horas}:${minutos}`;

  document.getElementById("Fecha").textContent = formato;
}

actualizarFecha();
setInterval(actualizarFecha, 60000);

