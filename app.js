// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let nombres = [];

function agregarAmigo(){
    let amigo = document.getElementById("amigo");
    console.log(amigo.value);

    //Verificar que el ingreso no es vacio
    if(amigo === ""){
        alert("Por favor, inserte un nombre");
        return;
    }

    nombres.push(amigo.value);
    
    limpiarCaja();
    
    actualizarListaAmigos();
}

function limpiarCaja() {
    document.querySelector('#amigo').value = '';
}

function actualizarListaAmigos(){
    const lista = document.getElementById("listaAmigos");

    //Limpiar la lista
    lista.innerHTML = "";

    //Recorrer el array y agregar cada nombre como <li>
    for (let i = 0; i < nombres.length; i++) {
        const amigo = nombres[i];
        lista.innerHTML += `<li>${amigo}</li>`;
    }
}

function sortearAmigo() {
    const resultado = document.getElementById("resultado");

    // Validar que haya al menos un amigo
    if (nombres.length === 0) {
        resultado.innerHTML = "<li>No hay amigos para sortear.</li>";
        return;
    }

    // Obtener el nombre sorteado usando la funcion que genera un indice aleatorio
    let nombreSorteado = nombres[generarIndice()];

    // Mostrar el resultado
    resultado.innerHTML = `<li>El amigo secreto es: <strong>${nombreSorteado}</strong></li>`;
}

function generarIndice(){
    // Generar un índice aleatorio entre 0 y el tamaño del array menos 1
    return Math.floor(Math.random() * nombres.length);
}
