// Se crea contenedor:
let contenedor = document.getElementById("randoms");

// Elemento para botón:
let botonJSON = document.getElementById("recJSON");

// Evento para el botón:
botonJSON.addEventListener("click", function() {
    // Limpiamos el contenido anterior del contenedor:
    contenedor.innerHTML = "";
    // Llamamos nuevamente a la función que hace el fetch:
    mostrarRandom();
});

// Se crea función para albergar fetch:
function mostrarRandom() {

    // Se consume API, con 'promesa' fetch:
    fetch(`https://randomuser.me/api/?results=3`) // En este caso, pedimos 3 resultados
    .then(res => res.json())
    .then(data => {

        // Se coloca título una sola vez:
        let titulo = document.createElement("h1");
        titulo.textContent = "Resultados Aleatorios";
        contenedor.appendChild(titulo);

        // Recorremos los 3 resultados con forEach:
        data.results.forEach(function(thg) {
            // Se define contenedor individual para cada persona:
            let div = document.createElement("div");
            div.innerHTML = `
                <img src = "${thg.picture.large}" alt = "${thg.large}">
                <p> Gender: ${thg.gender}</p>
                <p> Name: ${thg.name.first}</p>
                <p> Location: ${thg.location.city}</p>
                <p> E-mail: ${thg.email}</p>
                <br>
            `;

            // Agregamos div al objeto contenedor:
            contenedor.appendChild(div);
        });
    })
    // En caso de error en JSON:
    .catch(function(error) {
        console.error("¡Error al obtener el dato!:", error);
    });
};

// Se muestra función:
mostrarRandom();
