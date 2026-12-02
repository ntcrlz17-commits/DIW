//JavaScript del ejercicio anterior
console.log("app.js conectado")
const header = document.querySelector("header")
const tarjetas = document.querySelectorAll(".tarjeta")
console.log(tarjetas.length)

function cambiarTexto(){
    let titulo = document.querySelector("h1")
    titulo.textContent = "Nuevo título en la página de Inicio"
}
document.getElementById("btnTitulo").addEventListener("click", cambiarTexto)

function cambiarColorFondo(){
    tarjetas.forEach((tarjeta) =>{
        tarjeta.classList.add("destacado")
    })
}
document.getElementById("btnFondo").addEventListener("click", cambiarColorFondo)

function alternarColorFondo(){
    tarjetas.forEach((tarjeta) =>{
        tarjeta.classList.toggle("destacado")
    })
}
document.getElementById("btnAlternar").addEventListener("click", alternarColorFondo)


//JS Ejercicio 2

function cambiarTextoTarjeta(){
    let tarjeta = document.querySelector("div")
    tarjeta.innerHTML = "Has cambiado el texto de la tarjeta"
}

document.getElementById("btnPulsar").addEventListener("click", cambiarTextoTarjeta)

function cambiarClase(){
    let cabecera = document.querySelector("header")
    cabecera.classList.add("destacadoVerde")
}

document.querySelector("h1").addEventListener("mouseover", cambiarClase)

//Mouseover ejecuta código de js cuando el ratón entra en un elemento y :hover 
//sirve para aplicar estilos cuando el ratón pasa por encima.


//JS Ejercicio 3

let boton = document.querySelector(".btn-hamburguesa");
let menu = document.querySelector("#menu-principal");

boton.addEventListener("click", function () {
    const abierto = menu.classList.toggle("abierto");
});

//JS Ejercicio 4

document.querySelectorAll("details").forEach(function (item) {
    item.addEventListener("toggle", function () {
        if (item.open) {
            document.querySelectorAll("details").forEach(function (otro) {
                if (otro !== item) otro.open = false;
            });
        }
    });
})