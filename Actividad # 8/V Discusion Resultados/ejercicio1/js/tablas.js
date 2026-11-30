/* Discusión 1: creación de tablas HTML y edición de celdas mediante el DOM. */
'use strict';

let totalFilas = 0;
let totalColumnas = 0;

function mensaje(texto) {
    document.getElementById('mensaje').textContent = texto;
}

function enteroDentroDeRango(campo, minimo, maximo) {
    const valor = Number(campo.value);
    return campo.value.trim() !== '' && Number.isInteger(valor) && valor >= minimo && valor <= maximo;
}

function crearTabla() {
    const campoFilas = document.getElementById('filas');
    const campoColumnas = document.getElementById('columnas');

    // Límites de seguridad para evitar crear accidentalmente tablas inmensas.
    if (!enteroDentroDeRango(campoFilas, 1, 30) || !enteroDentroDeRango(campoColumnas, 1, 20)) {
        mensaje('Ingresa una cantidad entera de 1 a 30 filas y de 1 a 20 columnas.');
        return;
    }

    totalFilas = Number(campoFilas.value);
    totalColumnas = Number(campoColumnas.value);
    const tabla = document.createElement('table');
    tabla.id = 'tablaEditable';
    tabla.setAttribute('aria-label', 'Tabla editable generada');
    const cuerpo = document.createElement('tbody');

    for (let fila = 1; fila <= totalFilas; fila++) {
        const tr = document.createElement('tr');
        for (let columna = 1; columna <= totalColumnas; columna++) {
            const td = document.createElement('td');
            td.textContent = 'Dato ' + fila + '-' + columna;
            tr.appendChild(td);
        }
        cuerpo.appendChild(tr);
    }

    tabla.appendChild(cuerpo);
    document.getElementById('tablaContenedor').replaceChildren(tabla);

    const filaEditar = document.getElementById('filaEditar');
    const columnaEditar = document.getElementById('columnaEditar');
    const nuevoDato = document.getElementById('nuevoDato');
    filaEditar.max = String(totalFilas);
    columnaEditar.max = String(totalColumnas);
    filaEditar.value = '1';
    columnaEditar.value = '1';
    filaEditar.disabled = false;
    columnaEditar.disabled = false;
    nuevoDato.disabled = false;
    document.getElementById('actualizarCelda').disabled = false;
    mensaje('Tabla de ' + totalFilas + ' fila(s) y ' + totalColumnas + ' columna(s) creada correctamente.');
}

function actualizarCelda() {
    if (!totalFilas || !totalColumnas) {
        mensaje('Primero debes crear una tabla.');
        return;
    }

    const campoFila = document.getElementById('filaEditar');
    const campoColumna = document.getElementById('columnaEditar');
    const texto = document.getElementById('nuevoDato').value;

    if (!enteroDentroDeRango(campoFila, 1, totalFilas) ||
        !enteroDentroDeRango(campoColumna, 1, totalColumnas)) {
        mensaje('La fila debe estar entre 1 y ' + totalFilas +
            ', y la columna entre 1 y ' + totalColumnas + '.');
        return;
    }

    if (!texto.trim()) {
        mensaje('Escribe el contenido que sustituirá al de la celda.');
        return;
    }

    const fila = Number(campoFila.value);
    const columna = Number(campoColumna.value);
    const tabla = document.getElementById('tablaEditable');
    const celda = tabla.rows[fila - 1].cells[columna - 1];

    tabla.querySelectorAll('.actualizada').forEach(function (anterior) {
        anterior.classList.remove('actualizada');
    });

    celda.textContent = texto; // textContent evita interpretar la entrada como HTML.
    celda.classList.add('actualizada');
    mensaje('Se actualizó la celda ubicada en la fila ' + fila + ', columna ' + columna + '.');
}

document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('crearTabla').addEventListener('click', crearTabla);
    document.getElementById('actualizarCelda').addEventListener('click', actualizarCelda);
});
