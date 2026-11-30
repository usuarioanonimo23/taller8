/* Discusión 2: precio dinámico en función del tipo y cantidad de combustible. */
'use strict';

function formatearMoneda(numero) {
    return numero.toFixed(2);
}

function actualizarPrecio() {
    const seleccionado = document.querySelector('input[name="combustible"]:checked');
    const campoGalones = document.getElementById('galones');
    const campoTotal = document.getElementById('total');
    const detalle = document.getElementById('detalle');
    const mensaje = document.getElementById('mensaje');
    const galones = Number(campoGalones.value);
    const precio = Number(seleccionado.value);

    // Aparte de los límites, el valor debe ser un múltiplo exacto de 0.05.
    const incrementos = Math.round(galones / 0.05);
    const pasoValido = Math.abs(galones - incrementos * 0.05) < 1e-9;
    const valido = campoGalones.value.trim() !== '' && Number.isFinite(galones) &&
        galones >= 0.05 && galones <= 150 && pasoValido;

    if (!valido) {
        campoTotal.value = '';
        detalle.textContent = 'Cantidad no válida';
        mensaje.textContent = 'Ingresa entre 0.05 y 150 galones, en incrementos de 0.05.';
        return;
    }

    const total = galones * precio;
    campoTotal.value = formatearMoneda(total);
    detalle.textContent = formatearMoneda(galones) + ' galones × $' + formatearMoneda(precio) +
        ' (' + seleccionado.dataset.nombre + ')';
    mensaje.textContent = '';
}

document.addEventListener('DOMContentLoaded', function () {
    const formulario = document.getElementById('formCombustible');
    formulario.addEventListener('input', actualizarPrecio);
    formulario.addEventListener('change', actualizarPrecio);
    formulario.addEventListener('submit', function (evento) {
        evento.preventDefault();
    });
    actualizarPrecio();
});
