/* Ejercicio 1: acceso, creación, inserción, sustitución y eliminación de nodos. */
'use strict';

let nodoActual = null;
let cuentaId = 0;

function informar(mensaje) {
    document.getElementById('estado').textContent = mensaje;
}

function estaDentroDelDocumento(elemento) {
    const zona = document.getElementById('zonaDocumento');
    return elemento === zona || zona.contains(elemento);
}

function cambiarA(nuevoNodo) {
    if (!nuevoNodo || !estaDentroDelDocumento(nuevoNodo)) {
        informar('El elemento indicado no pertenece al documento de ejemplo.');
        return;
    }

    if (nodoActual && nodoActual.isConnected) {
        nodoActual.classList.remove('highlighted');
    }

    nodoActual = nuevoNodo;
    nodoActual.classList.add('highlighted');
    document.getElementById('gbi').value = nodoActual.id || '';
    informar('Elemento seleccionado: ' + (nodoActual.id || nodoActual.tagName.toLowerCase()) + '.');
}

function crearNuevoNodo(texto, etiqueta) {
    const nuevoNodo = document.createElement(etiqueta || 'p');
    const id = 'nuevo' + (++cuentaId);
    nuevoNodo.id = id;
    nuevoNodo.appendChild(document.createTextNode('[' + id + '] ' + texto));
    return nuevoNodo;
}

function obtenerTexto(id) {
    const texto = document.getElementById(id).value.trim();
    if (!texto) {
        informar('Escribe un texto antes de ejecutar esta operación.');
        document.getElementById(id).focus();
        return null;
    }
    return texto;
}

function porId() {
    const id = document.getElementById('gbi').value.trim();
    const destino = document.getElementById(id);
    if (!destino || !estaDentroDelDocumento(destino)) {
        informar('No se encontró un elemento válido con ID «' + id + '».');
        return;
    }
    cambiarA(destino);
}

function insertar() {
    const texto = obtenerTexto('ins');
    if (texto === null) return;

    const zona = document.getElementById('zonaDocumento');
    if (nodoActual === zona) {
        informar('Selecciona un elemento dentro de la zona para insertar antes de él.');
        return;
    }

    const nuevo = crearNuevoNodo(texto);
    nodoActual.parentNode.insertBefore(nuevo, nodoActual);
    cambiarA(nuevo);
}

function adjuntarNodo() {
    const texto = obtenerTexto('adjuntar');
    if (texto === null) return;

    // El DOM permite añadir hijos a cualquier Element. Para conservar HTML válido,
    // se inserta un <span> cuando el destino es un título, un párrafo o un enlace.
    const etiquetasEnLinea = ['P', 'H1', 'H2', 'H3', 'A', 'SPAN'];
    const etiqueta = etiquetasEnLinea.includes(nodoActual.tagName) ? 'span' : 'p';
    const nuevo = crearNuevoNodo(texto, etiqueta);
    if (etiqueta === 'span') {
        nuevo.style.display = 'block';
        nuevo.style.marginTop = '8px';
        nuevo.style.fontSize = '.8em';
    }

    nodoActual.appendChild(nuevo);
    cambiarA(nuevo);
}

function reemplazarActual() {
    const texto = obtenerTexto('reemplazar');
    if (texto === null) return;

    if (nodoActual === document.getElementById('zonaDocumento')) {
        informar('No se puede reemplazar la zona raíz del ejercicio.');
        return;
    }

    const nuevo = crearNuevoNodo(texto);
    nodoActual.parentNode.replaceChild(nuevo, nodoActual);
    cambiarA(nuevo);
}

function eliminar() {
    const zona = document.getElementById('zonaDocumento');
    if (nodoActual === zona) {
        informar('No se puede eliminar la zona raíz del ejercicio.');
        return;
    }

    const padre = nodoActual.parentNode;
    padre.removeChild(nodoActual); // El nodo se elimina desde su padre.
    cambiarA(padre);
    informar('Nodo eliminado. Nuevo elemento seleccionado: ' + (padre.id || padre.tagName.toLowerCase()) + '.');
}

function padre() {
    const zona = document.getElementById('zonaDocumento');
    if (nodoActual === zona || !nodoActual.parentElement) {
        informar('No hay otro elemento padre seleccionable dentro del ejemplo.');
        return;
    }
    cambiarA(nodoActual.parentElement);
}

function iniciar() {
    document.getElementById('formDOM').addEventListener('submit', function (evento) {
        evento.preventDefault();
    });

    const acciones = [
        ['botonPorId', porId],
        ['botonInsertar', insertar],
        ['botonAdjuntar', adjuntarNodo],
        ['botonReemplazar', reemplazarActual],
        ['botonEliminar', eliminar],
        ['botonPadre', padre]
    ];

    acciones.forEach(function (accion) {
        document.getElementById(accion[0]).addEventListener('click', accion[1]);
    });

    nodoActual = document.getElementById('encabezadogrande');
    nodoActual.classList.add('highlighted');
}

document.addEventListener('DOMContentLoaded', iniciar);
