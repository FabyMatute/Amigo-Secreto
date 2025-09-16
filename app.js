// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let lista = [];

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, ingrese un nombre válido.");
        return;
    }

    lista.push(nombre);
    const li = document.createElement("li");
    li.textContent = nombre;
    document.getElementById("listaAmigos").appendChild(li);
    input.value = "";
}

function sortearAmigo() {
    if (lista.length === 0) {
        alert("Agrega al menos un nombre antes de sortear.");
        return;
    }

    const indice = Math.floor(Math.random() * lista.length);
    const resultado = lista[indice];
    document.getElementById("resultado").innerHTML = `<li> El amigo secreto es: <strong>${resultado}</strong></li>`;
}