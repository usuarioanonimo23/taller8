/* Ejercicio 2: operaciones con los controles de un formulario mediante el DOM. */
'use strict';

function formatoDinero(cantidad) {
    return cantidad.toFixed(2);
}

function precioSeleccionado(formulario) {
    const seleccionado = formulario.querySelector('input[name="size"]:checked');
    return seleccionado ? Number(seleccionado.value) : 0;
}

function precioIngredientes(formulario) {
    let subtotal = 0;
    const casillas = formulario.querySelectorAll('#pizza_toppings input[type="checkbox"]:checked');
    casillas.forEach(function (casilla) {
        subtotal += Number(casilla.value);
    });
    return subtotal;
}

function actualizarTotal() {
    const formulario = document.getElementById('pizzaForm');
    const precioTamano = precioSeleccionado(formulario);
    const precioExtras = precioIngredientes(formulario);

    formulario.elements['sz_tot'].value = formatoDinero(precioTamano);
    formulario.elements['tops_tot'].value = formatoDinero(precioExtras);
    formulario.elements['total'].value = formatoDinero(precioTamano + precioExtras);
    document.getElementById('confirmacion').textContent = '';
}

function confirmarPedido(evento) {
    evento.preventDefault();
    const formulario = document.getElementById('pizzaForm');
    const tamaño = formulario.querySelector('input[name="size"]:checked');
    const nombreTamano = tamaño.closest('label').childNodes[1].textContent.trim();
    const ingredientes = Array.from(formulario.querySelectorAll('#pizza_toppings input:checked'));
    const nombres = ingredientes.map(function (casilla) {
        return casilla.parentElement.textContent.trim();
    });
    const descripcion = nombres.length ? nombres.join(', ') : 'sin ingredientes adicionales';
    document.getElementById('confirmacion').textContent =
        'Resumen del pedido de ejemplo: pizza ' + nombreTamano + ', ' + descripcion +
        '. Total: $' + formulario.elements['total'].value + '.';
}

document.addEventListener('DOMContentLoaded', function () {
    const formulario = document.getElementById('pizzaForm');
    formulario.addEventListener('change', actualizarTotal);
    formulario.addEventListener('submit', confirmarPedido);
    actualizarTotal();
});
