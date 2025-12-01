const NACIONALIDADES_ACEPTADAS = [
    { key: 'AU', name: "Australia" },
    { key: 'BR', name: "Brasil" },
    { key: 'CA', name: "Canadá" },
    { key: 'CH', name: "Suiza" },
    { key: 'DE', name: "Alemania" },
    { key: 'DK', name: "Dinamarca" },
    { key: 'ES', name: "España" },
    { key: 'FI', name: "Finlandia" },
    { key: 'FR', name: "Francia" },
    { key: 'GB', name: "Reino Unido" },
    { key: 'IE', name: "Irlanda" },
    { key: 'IN', name: "India" },
    { key: 'IR', name: "Irán" },
    { key: 'MX', name: "México" },
    { key: 'NL', name: "Países Bajos" },
    { key: 'NO', name: "Noruega" },
    { key: 'NZ', name: "Nueva Zelanda" },
    { key: 'RS', name: "Serbia" },
    { key: 'TR', name: "Turquía" },
    { key: 'UA', name: "Ucrania" },
    { key: 'US', name: "Estados Unidos" }
];

window.onload = function () {
    const form = this.document.getElementsByTagName('form');
    const inputs = form[0].getElementsByTagName('input');
    const selects = form[0].getElementsByTagName('select');
    for (let input of inputs) {
        input.onfocus = resaltarDesresaltar;
        input.addEventListener('blur', resaltarDesresaltar);
        input.addEventListener('input', validarCampo)
    }

    for (let select of selects) {
        select.onfocus = resaltar;
        select.addEventListener('blur', noResaltar);
    }
    llenarNacionalidades();
}

function llenarNacionalidades() {
    const nacionalidad = document.getElementById('nationality');

    for (let { key, name } of NACIONALIDADES_ACEPTADAS) {
        const opcion = document.createElement('option');
        opcion.value = key;
        opcion.textContent = name;
        nacionalidad.appendChild(opcion);
    }


}

function resaltar(evento) {
    const elemento = evento.target;
    elemento.classList.add('selected');
    activarLabel(elemento, true);
}

function noResaltar(evento) {
    const elemento = evento.target;
    elemento.classList.remove('selected');
    activarLabel(elemento, false);
}

function resaltarDesresaltar(evento) {
    const elemento = evento.target;
    const activo = elemento.classList.toggle('selected');
    activarLabel(elemento, activo);
}

function validarCampo(evento) {
    const SOLO_LETRAS = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/;
    const campo = evento.target;
    const texto = campo.value.trim();
    let error = "";

    if (!texto.length) {
        error = "El campo no puede estar vacio.";
    } else {

        const esNombre = campo.id === "first-name" || campo.id === "last-name";

        if (esNombre && !SOLO_LETRAS.test(texto)) {
            error = "Usa únicamente letras (acentos permitidos).";
        }
    }

    const span = campo.nextElementSibling;
    if (span && span.classList.contains("error")) {
        span.textContent = error;
    }
}

function activarLabel(input, activar) {
    const label = document.querySelector(`label[for="${input.id}"]`);

    if (label) {
        if (activar) {
            label.classList.add("label-activa");
        } else {
            label.classList.remove("label-activa");
        }
    }
}

