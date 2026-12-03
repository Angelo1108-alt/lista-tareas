const tarea = document.querySelector("#tarea");
const agregar = document.querySelector("#agregar");
const lista = document.querySelector("#lista-tareas");
const error = document.querySelector("#error");

const total = document.querySelector("#total");
const completadas = document.querySelector("#completadas");
const pendientes = document.querySelector("#pendientes");
const progreso = document.querySelector("#progreso");
const porcentaje = document.querySelector("#porcentaje");

function actualizarProgreso() {

    const cantidadTotal = lista.children.length;

    const cantidadCompletadas = lista.querySelectorAll(".completada").length;

    const cantidadPendientes = cantidadTotal - cantidadCompletadas;

    total.textContent = cantidadTotal;
    completadas.textContent = cantidadCompletadas;
    pendientes.textContent = cantidadPendientes;

    let resultado = 0;

    if (cantidadTotal > 0) {
        resultado = Math.round((cantidadCompletadas / cantidadTotal) * 100);
    }

    progreso.style.width = resultado + "%";
    porcentaje.textContent = resultado + " % completado";
}

agregar.addEventListener("click", function () {

    const texto = tarea.value.trim();

    if (texto === "") {
        error.textContent = "Debes escribir una tarea.";
        return;
    }

    error.textContent = "";

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = texto;

    const completar = document.createElement("button");
    completar.textContent = "Completar";
    completar.classList.add("completar");

    const eliminar = document.createElement("button");
    eliminar.textContent = "Eliminar";
    eliminar.classList.add("eliminar");

    li.append(span, completar, eliminar);
    lista.append(li);

    tarea.value = "";

    actualizarProgreso();
});

lista.addEventListener("click", function (evento) {

    if (evento.target.classList.contains("completar")) {

        const li = evento.target.parentElement;

        li.classList.add("completada");

        evento.target.disabled = true;

        actualizarProgreso();
    }

    if (evento.target.classList.contains("eliminar")) {

        const li = evento.target.parentElement;

        li.remove();

        actualizarProgreso();
    }
});