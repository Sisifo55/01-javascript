let registros = JSON.parse(localStorage.getItem("registrosEstudio")) || {};

function obtenerFechaActual() {
    const hoy = new Date();

    const año = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");

    return `${año}-${mes}-${dia}`;
}

function obtenerDiaSemana(fechaTexto) {
    const fecha = new Date(fechaTexto);

    const dias = [
        "domingo",
        "lunes",
        "martes",
        "miércoles",
        "jueves",
        "viernes",
        "sábado"
    ];

    return dias[fecha.getDay()];
}

function añadirTiempo(minutos) {
    const fecha = obtenerFechaActual();

    if (!registros[fecha]) {
        registros[fecha] = 0;
    }

    registros[fecha] += minutos;

    guardarDatos();
    mostrarDatos();
}

function añadirTiempoPersonalizado() {
    const input = document.getElementById("minutosPersonalizados");
    const minutos = Number(input.value);

    if (isNaN(minutos) || minutos <= 0) {
        alert("Introduce un número válido de minutos.");
        return;
    }

    añadirTiempo(minutos);

    input.value = "";
}

function convertirMinutos(minutosTotales) {
    const horas = Math.floor(minutosTotales / 60);
    const minutos = minutosTotales % 60;

    return `${horas} h ${minutos} min`;
}

function formatearFecha(fechaTexto) {
    const partes = fechaTexto.split("-");

    const año = partes[0];
    const mes = partes[1];
    const dia = partes[2];

    return `${dia}/${mes}/${año}`;
}

function guardarDatos() {
    localStorage.setItem("registrosEstudio", JSON.stringify(registros));
}

function mostrarDatos() {
    const tabla = document.getElementById("tablaEstudio");
    const totalGeneral = document.getElementById("totalGeneral");

    tabla.innerHTML = "";

    let total = 0;

    const fechasOrdenadas = Object.keys(registros).sort();

    for (const fecha of fechasOrdenadas) {
        const minutos = registros[fecha];

        total += minutos;

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${formatearFecha(fecha)}</td>
            <td>${obtenerDiaSemana(fecha)}</td>
            <td>${convertirMinutos(minutos)}</td>
        `;

        tabla.appendChild(fila);
    }

    totalGeneral.textContent = convertirMinutos(total);
}

function borrarTodo() {
    const confirmar = confirm("¿Seguro que quieres borrar todos los registros?");

    if (confirmar) {
        registros = {};
        localStorage.removeItem("registrosEstudio");
        mostrarDatos();
    }
}

mostrarDatos();