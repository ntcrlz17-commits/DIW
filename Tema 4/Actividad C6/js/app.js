const formulario = document.querySelector("form");

formulario.addEventListener("submit", function (event) {
    const email = document.querySelector("#email");
    const errorEmail = document.querySelector("#error-email");

    if (!email.value.includes("@")) {
        event.preventDefault(); 
        errorEmail.textContent = "Introduce un correo válido.";
        errorEmail.classList.add("visible");
    } else {
        errorEmail.classList.remove("visible");
    }
});