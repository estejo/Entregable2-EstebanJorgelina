document.addEventListener("DOMContentLoaded", () => {
  class Estudiante {
    constructor(nombre, asignatura, notas) {
      this.nombre = nombre;
      this.asignatura = asignatura;
      this.notas = notas;
    }
    notaMaxima() { return Math.max(...this.notas); }
    notaMinima() { return Math.min(...this.notas); }
    promedio() {
      return (this.notas.reduce((a, n) => a + n, 0) / this.notas.length).toFixed(2);
    }
  }

  const STORAGE_KEY = "notas_estudiantes";
  let estudiantes = cargar();

  const form = document.getElementById("formEstudiante");
  const btnAgregar = document.getElementById("agregarAsignatura");
  const tabla = document.getElementById("tablaResultados");
  const resultadosDiv = document.getElementById("resultados");

  function cargar() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data).map(e => new Estudiante(e.nombre, e.asignatura, e.notas));
  }

  function guardar() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estudiantes));
  }

  function renderTabla() {
    tabla.innerHTML = "";
    if (estudiantes.length > 0) resultadosDiv.style.display = "block";
    estudiantes.forEach(e => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${e.nombre}</td>
        <td>${e.asignatura}</td>
        <td>${e.notaMaxima()}</td>
        <td>${e.notaMinima()}</td>
        <td>${e.promedio()}</td>
      `;
      tabla.appendChild(tr);
    });
  }

  renderTabla();

  form.addEventListener("submit", e => {
    e.preventDefault();
    const nombre = document.getElementById("nombreEstudiante").value.trim();
    const asignatura = document.getElementById("asignatura").value.trim();
    const notas = Array.from(document.querySelectorAll(".nota"))
      .map(n => parseFloat(n.value))
      .filter(n => !isNaN(n) && n >= 0 && n <= 10);

    if (!nombre || !asignatura || notas.length === 0) {
      alert("Por favor complete todos los campos y al menos una nota valida (0 a 10).");
      return;
    }

    estudiantes.push(new Estudiante(nombre, asignatura, notas));
    guardar();
    renderTabla();
  });

  btnAgregar.addEventListener("click", () => {
    form.reset();
  });
});