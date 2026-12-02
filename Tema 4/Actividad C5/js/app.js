//tabs
document.querySelectorAll(".tab").forEach(function (boton) {
    boton.addEventListener("click", function () {
        document.querySelectorAll(".tab").forEach(b => b.classList.remove("activa"));
        document.querySelectorAll(".panel-tab").forEach(p => p.classList.remove("visible"));

        boton.classList.add("activa");
        document.getElementById(boton.dataset.tab).classList.add("visible");
    });
});


//carrusel
const imagenes = ["foto1.jpg", "foto2.jpg", "foto3.jpg"];

let indiceActual = 0;

const visor = document.querySelector(".carrusel img");

function mostrarImagen(indice) {
    visor.src = imagenes[indice];
}

document.querySelector(".btn-siguiente").addEventListener("click", function () {
    indiceActual = (indiceActual + 1) % imagenes.length; 
    mostrarImagen(indiceActual);
});

document.querySelector(".btn-anterior").addEventListener("click", function () {
    indiceActual = (indiceActual - 1 + imagenes.length) % imagenes.length;
    mostrarImagen(indiceActual);
});