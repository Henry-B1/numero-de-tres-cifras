function verificarCifras() {
    let numero = document.getElementById("numero").value;
    let respuesta = document.getElementById("respuesta");

    if (numero === "" || numero <= 0 || !Number.isInteger(Number(numero))) {
        respuesta.textContent = "Por favor, ingrese un número entero positivo válido.";
        return;
    }

    let cifras = numero.length;

    if (cifras === 1) {
        respuesta.textContent = "El número tiene 1 cifra.";
    } else if (cifras === 2) {
        respuesta.textContent = "El número tiene 2 cifras.";
    } else if (cifras === 3) {
        respuesta.textContent = "El número tiene 3 cifras.";
    } else {
        respuesta.textContent = "Error: El número tiene más de 3 cifras.";
    }
}
