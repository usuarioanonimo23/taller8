/* Ejercicio 3: administración de una lista dinámica de nodos <p>. */
'use strict';

let nodeChangingArea;

function parrafosActuales() {
    return Array.from(nodeChangingArea.getElementsByTagName('p'));
}

function actualizarOpciones(preferida) {
    const selector = document.getElementById('grafCount');
    const parrafos = parrafosActuales();
    selector.replaceChildren();

    if (parrafos.length === 0) {
        const opcion = new Option('Sin párrafos', '');
        selector.add(opcion);
        selector.disabled = true;
        nodeChangingArea.hidden = true;
        return;
    }

    parrafos.forEach(function (_, indice) {
        selector.add(new Option('Párrafo ' + (indice + 1), String(indice)));
    });

    selector.disabled = false;
    selector.selectedIndex = Math.max(0, Math.min(preferida, parrafos.length - 1));
    nodeChangingArea.hidden = false;
}

function crearParrafo(texto) {
    const p = document.createElement('p');
    p.appendChild(document.createTextNode(texto));
    return p;
}

function informar(texto) {
    document.getElementById('estado').textContent = texto;
}

function cambiarNodos(evento) {
    evento.preventDefault();
    const accion = document.querySelector('input[name="nodeAction"]:checked').value;
    const texto = document.getElementById('textArea').value.trim();
    const selector = document.getElementById('grafCount');
    const lista = parrafosActuales();
    const indice = selector.disabled ? -1 : selector.selectedIndex;
    let proximaSeleccion = indice;

    if (accion !== 'eliminar' && !texto) {
        informar('Debes escribir el texto del párrafo.');
        return;
    }

    if (accion !== 'agregar' && lista.length === 0) {
        informar('Primero debes añadir al menos un párrafo.');
        return;
    }

    switch (accion) {
        case 'agregar':
            nodeChangingArea.appendChild(crearParrafo(texto));
            proximaSeleccion = lista.length;
            informar('Se añadió el párrafo ' + (lista.length + 1) + '.');
            break;
        case 'eliminar':
            nodeChangingArea.removeChild(lista[indice]);
            informar('Se eliminó el párrafo ' + (indice + 1) + '.');
            break;
        case 'insertar':
            nodeChangingArea.insertBefore(crearParrafo(texto), lista[indice]);
            informar('Se insertó un párrafo antes del número ' + (indice + 1) + '.');
            break;
        case 'reemplazar':
            nodeChangingArea.replaceChild(crearParrafo(texto), lista[indice]);
            informar('Se reemplazó el párrafo ' + (indice + 1) + '.');
            break;
        default:
            informar('Selecciona una operación válida.');
            return;
    }

    actualizarOpciones(proximaSeleccion);
}

document.addEventListener('DOMContentLoaded', function () {
    nodeChangingArea = document.getElementById('modificable');
    document.getElementById('formNodos').addEventListener('submit', cambiarNodos);
    actualizarOpciones(0);
});
