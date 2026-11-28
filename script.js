// ESPERAR A QUE CARGUE LA PÁGINA
document.addEventListener("DOMContentLoaded", function () {

    // IDENTIFICAR LA PÁGINA ACTUAL
    const enlaces = document.querySelectorAll(".menu-navegacion a");

    enlaces.forEach(function (enlace) {

        const paginaActual = window.location.pathname.split("/").pop();

        if (enlace.getAttribute("href") === paginaActual) {
            enlaces.forEach(function (item) {
                item.classList.remove("activo");
            });

            enlace.classList.add("activo");
        }
    });

    // BOTÓN PARA VOLVER AL INICIO
    const botonInicio = document.createElement("button");

    botonInicio.textContent = "↑";
    botonInicio.classList.add("boton-inicio");
    botonInicio.setAttribute("aria-label", "Volver al inicio");

    document.body.appendChild(botonInicio);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            botonInicio.classList.add("mostrar");
        } else {
            botonInicio.classList.remove("mostrar");
        }

    });

    botonInicio.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // MENSAJE DE BIENVENIDA
    console.log("Bienvenido a Sabor Verde");

    // FORMULARIO DE CONTACTO
    const formulario = document.getElementById("formularioContacto");

    if (formulario) {

        formulario.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const respuesta = document.getElementById("respuestaFormulario");

            respuesta.textContent = "¡Gracias por contactarnos, " + nombre + "! Tu mensaje fue registrado correctamente.";

            respuesta.style.color = "green";

            formulario.reset();

        });

    }

});