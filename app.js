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
