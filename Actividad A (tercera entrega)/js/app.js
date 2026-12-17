//MENÚ HAMBURGUESA
const boton = document.querySelector(".btn-hamburguesa");
const menu = document.querySelector("#menu-principal");

if (boton && menu) {
    boton.addEventListener("click", function () {
        const abierto = menu.classList.toggle("abierto");
        boton.setAttribute("aria-expanded", abierto);
    });
}

//MODAL 
const modal = document.getElementById("modal-comic");
const btnCerrar = document.getElementById("cerrar-modal");

if (modal && btnCerrar) {
    btnCerrar.addEventListener("click", function () {
        modal.classList.remove("abierto");
        modal.close();
    });

    modal.addEventListener("close", function () {
        modal.classList.remove("abierto");
    });
}

//JSON
const contenedorRec = document.getElementById("grid-recomendaciones");
const contenedorVendidos = document.getElementById("grid-vendidos");

if (contenedorRec && contenedorVendidos) {
    fetch("js/datos.json")
        .then(function (res) {
            return res.json();
        })
        .then(function (datos) {
            datos.comics.forEach(function (comic) {
                const tarjeta = document.createElement("div");
                tarjeta.classList.add("ficha-comic");
                tarjeta.innerHTML = `
                    <img src="${comic.imagen}" alt="Portada ${comic.titulo}">
                    <h2>${comic.titulo}</h2>
                    <p class="precio">${comic.precio}</p>
                    <button type="button" class="btn-sinopsis">Ver sinopsis</button>
                `;

                tarjeta.querySelector(".btn-sinopsis").addEventListener("click", function () {
                    document.getElementById("modal-titulo").textContent = comic.titulo;
                    document.getElementById("modal-autor").textContent = comic.autor;
                    document.getElementById("modal-sinopsis").textContent = comic.sinopsis;
                    document.getElementById("modal-precio").textContent = comic.precio;

                    modal.showModal();
                    modal.classList.add("abierto");
                });

                if (comic.seccion === "recomendaciones") {
                    contenedorRec.appendChild(tarjeta);
                } else {
                    contenedorVendidos.appendChild(tarjeta);
                }
            });
        })
        .catch(function (error) {
            console.error("Error cargando JSON:", error);
        });
}

//VALIDACIÓN FORMULARIO CONTACTO
const formulario = document.querySelector("#form-contacto");

if (formulario) {
    formulario.addEventListener("submit", function (event) {
        const nombre = document.querySelector("#nombre");
        const errorNombre = document.querySelector("#error-nombre");

        const email = document.querySelector("#email");
        const errorEmail = document.querySelector("#error-email");

        const asunto = document.querySelector("#asunto");
        const errorAsunto = document.querySelector("#error-asunto");

        const mensaje = document.querySelector("#mensaje");
        const errorMensaje = document.querySelector("#error-mensaje");

        if (nombre.value.trim().length < 3) {
            event.preventDefault();
            errorNombre.textContent = "Introduce al menos 3 caracteres.";
            errorNombre.classList.add("visible");
        } else {
            errorNombre.classList.remove("visible");
        }

        if (!email.value.includes("@")) {
            event.preventDefault();
            errorEmail.textContent = "Introduce un correo válido.";
            errorEmail.classList.add("visible");
        } else {
            errorEmail.classList.remove("visible");
        }

        if (asunto.value.trim().length < 4) {
            event.preventDefault();
            errorAsunto.textContent = "Introduce al menos 4 caracteres.";
            errorAsunto.classList.add("visible");
        } else {
            errorAsunto.classList.remove("visible");
        }

        if (mensaje.value.trim().length < 10) {
            event.preventDefault();
            errorMensaje.textContent = "Escribe al menos 10 caracteres.";
            errorMensaje.classList.add("visible");
        } else {
            errorMensaje.classList.remove("visible");
        }
    });
}