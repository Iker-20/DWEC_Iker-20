//Creo varias variables para guardar los elementos HTML
let titulo = document.getElementById("titulo");

let contador = document.getElementById("contador");

let formulario = document.getElementById("formulario-grupo");

let nombreGrupo = document.getElementById("nombre-grupo");

let estiloGrupo = document.getElementById("estilo-grupo");

let mensaje = document.getElementById("mensaje");

let listaGrupos = document.getElementById("lista-grupos");

let btnResaltar = document.getElementById("btn-resaltar");

let btnLimpiar = document.getElementById("btn-limpiar");

//Funcion para añadir los grupos
function anadirGrupo(nombre, estilo){

    let li = document.createElement("li");

    li.textContent = nombre + " (" + estilo + ")";

    listaGrupos.appendChild(li);
}
//Añado los grupos iniciales
anadirGrupo("Kortatu", "Punk");
anadirGrupo("Zea Mays", "Rock");
anadirGrupo("Esne Beltza", "Folk");

contador.textContent = "Total de grupos: " + listaGrupos.children.length;

//Añado un grupo nuevo
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = nombreGrupo.value.trim();

    let estilo = estiloGrupo.value;

    if (nombre === ""){

        mensaje.textContent = "Tienes que escribir el nombre de un grupo";

        mensaje.style.color = "red";

        return;
    }

    anadirGrupo(nombre, estilo);

    nombreGrupo.value = "";

    contador.textContent = "Total de grupos: " + listaGrupos.children.length;

    mensaje.textContent = "Grupo añadido correctamente";

    mensaje.style.color = "green";
});

//Resalto el titulo
btnResaltar.addEventListener("click", function(){
    titulo.className = "destacado";
});

//Borro la lista de los grupos
btnLimpiar.addEventListener("click", function(){

    listaGrupos.innerHTML = "";

    contador.textContent = "Total de grupos: 0";

    mensaje.textContent = "";
});