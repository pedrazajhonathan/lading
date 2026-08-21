// funcion para el menu

let hola = document.getElementById("link")
let container = document.getElementById("barras")

container.addEventListener("click", () => {
    container.classList.toggle("hola")
    hola.classList.toggle("altura")
})