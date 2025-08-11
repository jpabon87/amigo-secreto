// Lista de amigos para el sorteo
    let amigos = [];

    function agregarAmigo() { 
        const inputAmigo = document.getElementById('amigo');
        const nombre = inputAmigo.value.trim();

        if (nombre === '') {
            alert('Por favor, escribe un nombre.');
            return;
        }

        // Agregar al array
        amigos.push(nombre);

        // Agregar a la lista visible en HTML
        const li = document.createElement('li');
        li.textContent = nombre;
        document.getElementById('listaAmigos').appendChild(li);

        // Limpiar el input
        inputAmigo.value = '';
    }

    function sortearAmigo() {
        const boton = document.querySelector(".button-draw");
        const listaResultados = document.getElementById("resultado");
        const listaAmigosHTML = document.getElementById("listaAmigos");

        if (amigos.length === 0) {
            alert("Ya no quedan amigos en la lista.");
            boton.disabled = true;
            return;
        }

        // Generar índice aleatorio
        let indiceAleatorio = Math.floor(Math.random() * amigos.length);

        // Obtener y eliminar del array
        let amigoSorteado = amigos.splice(indiceAleatorio, 1)[0];

        // Eliminar también de la lista visible original
        listaAmigosHTML.removeChild(listaAmigosHTML.children[indiceAleatorio]);

        // Agregar el resultado a la lista final
        let nuevoElemento = document.createElement("li");
        nuevoElemento.textContent = amigoSorteado;
        listaResultados.appendChild(nuevoElemento);

        // Si ya no quedan amigos, desactivar botón y mostrar mensaje final
        if (amigos.length === 0) {
            boton.disabled = true;
            let mensajeFinal = document.createElement("li");
            mensajeFinal.textContent = "Todos los amigos han sido sorteados";
            mensajeFinal.style.fontWeight = "bold";
            listaResultados.appendChild(mensajeFinal);
        }
    }

