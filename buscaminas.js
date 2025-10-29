"use strict"

function main() {
    // capturar el evento click del botón
    // OJO: hay que deshabilitar la acción por defecto
    // (no quiero que recargue la página)

    // desde el manejador de evento
    // tengo que leer el valor del input

    // genero tablero (no usar <table>)
    // rellenar con minas aleatorias
}


{
    // Como crear un elemento del DOM
    const casilla = document.createElement("div")
    casilla.classList.add('casilla')
    casilla.classList.add('casilla-vacia')

    if(casilla.classList.contains('casilla')) {  }

    const tablero = document.getElementById('tablero')
    tablero.appendChild(casilla)
}
