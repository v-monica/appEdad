const day = document.getElementById('day');
const month = document.getElementById('month');
const year = document.getElementById('year');

const botonSumar = document.getElementById('btnSuma');
const resultadoAnios = document.getElementById('años');
const resultadoMeses = document.getElementById('meses');
const resultadoDias = document.getElementById('dias');

let calculado = false;

botonSumar.addEventListener("click", () => {
  if (!calculado) {
    limpiarErrores();

    let hayError = false;

    if (!day.value) { crearError(day, "this field is required"); hayError = true; }
    if (!month.value) { crearError(month, "this field is required"); hayError = true; }
    if (!year.value) { crearError(year, "this field is required"); hayError = true; }
    if (hayError) return;

    const valorDia = Number(day.value);
    const valorMes = Number(month.value);
    const valorYear = Number(year.value);

    const fechaActual = new Date();
    const yearActual = fechaActual.getFullYear();

    if (valorMes < 1 || valorMes > 12) { crearError(month, "must be a valid month"); hayError = true; }
    if (valorYear > yearActual) { crearError(year, "must be in the past"); hayError = true; }

    const diasEnMes = new Date(valorYear, valorMes, 0).getDate();
    if (valorDia < 1 || valorDia > diasEnMes) { crearError(day, "must be a valid date"); hayError = true; }

    const fechaNacimiento = new Date(valorYear, valorMes - 1, valorDia);

    if (fechaNacimiento > fechaActual) { 
      hayError = true; 
    }
    if (hayError) return;

    let edadAños = fechaActual.getFullYear() - fechaNacimiento.getFullYear();
    let edadMeses = fechaActual.getMonth() - fechaNacimiento.getMonth();
    let edadDias = fechaActual.getDate() - fechaNacimiento.getDate();

    if (edadDias < 0) {
      edadMeses--;
      const ultimoMes = new Date(fechaActual.getFullYear(), fechaActual.getMonth(), 0);
      edadDias += ultimoMes.getDate();
    }

    if (edadMeses < 0) {
      edadAños--;
      edadMeses += 12;
    }

    resultadoAnios.textContent = edadAños;
    resultadoMeses.textContent = edadMeses;
    resultadoDias.textContent = edadDias;


    calculado = true;

  } else {
    day.value = "";
    month.value = "";
    year.value = "";

    limpiarErrores();

    resultadoAnios.textContent = "--";
    resultadoMeses.textContent = "--";
    resultadoDias.textContent = "--";


    calculado = false;
  }
});

function crearError(input, mensaje) {
  const small = document.createElement("small");
  small.classList.add("error");
  small.textContent = mensaje;
  input.parentElement.appendChild(small);
  input.classList.add("input-error");
  input.previousElementSibling.classList.add("label-error");
}

function limpiarErrores() {
  const errores = document.querySelectorAll(".error");
  errores.forEach(error => error.remove());

  const inputs = document.querySelectorAll("input");
  inputs.forEach(input => input.classList.remove("input-error"));

  const labels = document.querySelectorAll("h3");
  labels.forEach(label => label.classList.remove("label-error"));
}
