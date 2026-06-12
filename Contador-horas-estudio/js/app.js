let registros = JSON.parse(localStorage.getItem("registrosEstudio")) || {
    ciberseguridad: {},
    javascript: {},
    python: {}
};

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

function añadirTiempo(curso, minutos) {
    const fecha = obtenerFechaActual();

    if (!registros[curso]) {
        registros[curso] = {};
    }

    if (!registros[curso][fecha]) {
        registros[curso][fecha] = 0;
    }

    registros[curso][fecha] += minutos;

    guardarDatos();
    mostrarDatos();
}

function añadirTiempoPersonalizado(curso) {
    const input = document.getElementById(`input-${curso}`);
    const minutos = Number(input.value);

    if (isNaN(minutos) || minutos <= 0) {
        alert("Introduce un número válido de minutos.");
        return;
    }

    añadirTiempo(curso, minutos);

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
    const cursos = ["ciberseguridad", "javascript", "python"];

    for (const curso of cursos) {
        const tabla = document.getElementById(`tabla-${curso}`);
        const totalCurso = document.getElementById(`total-${curso}`);

        tabla.innerHTML = "";

        let total = 0;

        const fechasOrdenadas = Object.keys(registros[curso] || {}).sort();

        for (const fecha of fechasOrdenadas) {
            const minutos = registros[curso][fecha];

            total += minutos;

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${formatearFecha(fecha)}</td>
                <td>${obtenerDiaSemana(fecha)}</td>
                <td>${convertirMinutos(minutos)}</td>
            `;

            tabla.appendChild(fila);
        }

        totalCurso.textContent = convertirMinutos(total);
    }
}

function borrarCurso(curso) {
    const confirmar = confirm(`¿Seguro que quieres borrar los registros de ${curso}?`);

    if (confirmar) {
        registros[curso] = {};
        guardarDatos();
        mostrarDatos();
    }
}

function borrarTodo() {
    const confirmar = confirm("¿Seguro que quieres borrar todos los registros?");

    if (confirmar) {
        registros = {
            ciberseguridad: {},
            javascript: {},
            python: {}
        };

        localStorage.removeItem("registrosEstudio");
        mostrarDatos();
    }
}

mostrarDatos();