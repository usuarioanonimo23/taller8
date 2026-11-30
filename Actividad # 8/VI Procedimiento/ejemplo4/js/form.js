/* Ejercicio 4: creación y eliminación de campos usando createElement y removeChild. */
'use strict';

let contador = 0;

const configuraciones = {
    nombre: { etiqueta: 'Nombre', tipo: 'text', placeholder: 'Nombre' },
    correo: { etiqueta: 'Correo electrónico', tipo: 'email', placeholder: 'Correo electrónico' },
    contacto: { etiqueta: 'Contacto', tipo: 'tel', placeholder: 'Contacto' },
    comentario: { etiqueta: 'Comentario', tipo: 'textarea', placeholder: 'Comentario' },
    foto: { etiqueta: 'Foto', tipo: 'file', placeholder: '' }
};

function informar(texto) {
    document.getElementById('estado').textContent = texto;
}

function actualizarIndicacion() {
    document.getElementById('indicacion').hidden =
        document.getElementById('myForm').children.length > 0;
}

function eliminarCampo(id) {
    const contenedor = document.getElementById('myForm');
    const hijo = document.getElementById(id);
    if (hijo && hijo.parentNode === contenedor) {
        contenedor.removeChild(hijo);
        informar('El campo seleccionado fue eliminado.');
    }
    actualizarIndicacion();
}

function crearCampo(tipo) {
    const configuracion = configuraciones[tipo];
    if (!configuracion) return;

    contador += 1;
    const idCampo = 'campo_' + contador;
    const idControl = 'control_' + contador;
    const fila = document.createElement('div');
    fila.className = 'campo-dinamico';
    fila.id = idCampo;

    const zonaControl = document.createElement('div');
    zonaControl.className = 'control-contenedor';

    const etiqueta = document.createElement('label');
    etiqueta.htmlFor = idControl;
    etiqueta.textContent = configuracion.etiqueta + ':';
    zonaControl.appendChild(etiqueta);

    const control = configuracion.tipo === 'textarea'
        ? document.createElement('textarea')
        : document.createElement('input');

    if (configuracion.tipo !== 'textarea') {
        control.type = configuracion.tipo;
    }
    control.id = idControl;
    control.name = 'elemento_' + contador;
    control.placeholder = configuracion.placeholder;
    if (tipo === 'foto') {
        control.accept = 'image/*';
    }
    zonaControl.appendChild(control);
    fila.appendChild(zonaControl);

    const botonBorrar = document.createElement('button');
    botonBorrar.type = 'button';
    botonBorrar.className = 'borrar';
    botonBorrar.title = 'Eliminar ' + configuracion.etiqueta;
    botonBorrar.setAttribute('aria-label', 'Eliminar ' + configuracion.etiqueta);

    botonBorrar.textContent = '×';
    botonBorrar.addEventListener('click', function () {
        eliminarCampo(idCampo);
    });
    fila.appendChild(botonBorrar);

    document.getElementById('myForm').appendChild(fila);
    actualizarIndicacion();
    informar('Se agregó el campo «' + configuracion.etiqueta + '».');
}

function restablecer() {
    document.getElementById('myForm').replaceChildren();
    actualizarIndicacion();
    informar('Se eliminaron todos los campos.');
}

function enviar(evento) {
    evento.preventDefault();
    const cantidad = document.getElementById('myForm').children.length;
    informar(cantidad > 0
        ? 'Formulario de demostración con ' + cantidad + ' campo(s). No se envían datos a un servidor.'
        : 'Agrega al menos un campo para construir el formulario.');
}

document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('button[data-campo]').forEach(function (boton) {
        boton.addEventListener('click', function () {
            crearCampo(boton.dataset.campo);
        });
    });
    document.getElementById('restablecer').addEventListener('click', restablecer);
    document.getElementById('mainform').addEventListener('submit', enviar);
    actualizarIndicacion();
});
