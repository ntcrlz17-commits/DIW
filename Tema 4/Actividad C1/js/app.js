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