const input = document.getElementById("tareaInput");
const boton = document.getElementById("agregarBtn");
const lista = document.getElementById("listaTareas");
const mensajeError = document.getElementById("mensajeError");
const limpiarBtn = document.getElementById("limpiarBtn");

let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

// Cargar tareas guardadas
tareas.forEach((tarea, index) => crearTarea(tarea, index));

boton.addEventListener("click", agregarTarea);
limpiarBtn.addEventListener("click", limpiarCompletadas);

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") agregarTarea();
});

function agregarTarea() {
    const texto = input.value.trim();

    if (texto === "") {
        mensajeError.textContent = "⚠️ Debes escribir una tarea";
        return;
    }

    mensajeError.textContent = "";

    const nuevaTarea = {
        texto,
        completada: false
    };

    tareas.push(nuevaTarea);
    guardarTareas();
    renderizarTareas();
    input.value = "";
}

function crearTarea(tarea, index) {
    const li = document.createElement("li");
    li.textContent = tarea.texto;

    if (tarea.completada) li.classList.add("completada");

    li.addEventListener("click", () => {
        tareas[index].completada = !tareas[index].completada;
        guardarTareas();
        renderizarTareas();
    });

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";

    btnEliminar.addEventListener("click", (e) => {
        e.stopPropagation();
        tareas.splice(index, 1);
        guardarTareas();
        renderizarTareas();
    });

    li.appendChild(btnEliminar);
    lista.appendChild(li);
}

function renderizarTareas() {
    lista.innerHTML = "";
    tareas.forEach((tarea, index) => crearTarea(tarea, index));
}

function limpiarCompletadas() {
    tareas = tareas.filter(t => !t.completada);
    guardarTareas();
    renderizarTareas();
}

function guardarTareas() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}
