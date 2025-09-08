// main.js
import { esBisiesto } from './utilidades.js';

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formBisiesto");
  const input = document.getElementById("anio");
  const resultado = document.getElementById("resultado");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // evita que se recargue la página
    const anio = parseInt(input.value);
    if (isNaN(anio)) {
      resultado.textContent = "Por favor ingresa un número válido.";
    } else {
      resultado.textContent = `${anio} → ${esBisiesto(anio)}`;
    }
  });
});
