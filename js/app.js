const tarea = document.querySelector("#tarea");
const agregar = document.querySelector("#agregar");
const lista = document.querySelector("#lista-tareas");
const error = document.querySelector("#error");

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
});