// Saldo inicial
let saldo = Number(localStorage.getItem("saldo")) || 100000;

// Contacto seleccionado
let contactoSeleccionado = null;

// Elementos del DOM
const btnAgregar = document.getElementById("btn-agregar-contacto");
const listaContactos = document.getElementById("listaContactos");
const formTransferencia = document.getElementById("formTransferencia");
const monto = document.getElementById("monto");

// Evita que el botón recargue la página
btnAgregar.addEventListener("click", function(event){

    event.preventDefault();

    const nombre = prompt("Ingrese nombre y apellido:");

    if(nombre === null || nombre === "") return;

    const cbu = prompt("Ingrese número de CBU:");

    if(cbu === null || cbu === "") return;

    const alias = prompt("Ingrese Alias:");

    if(alias === null || alias === "") return;

    const banco = prompt("Ingrese Nombre del Banco:");

    if(banco === null || banco === "") return;

    // Crear contacto
    const nuevoContacto = document.createElement("li");

    nuevoContacto.classList.add("list-group-item");

    nuevoContacto.innerText =
    `${nombre} - CBU: ${cbu} - Alias: ${alias} - Banco: ${banco}`;

    listaContactos.appendChild(nuevoContacto);

});
//Seleccionar un contacto

listaContactos.addEventListener("click", function(event){

    if(event.target.tagName === "LI"){

        // quitar selección anterior
        const contactos = document.querySelectorAll("#listaContactos li");

        contactos.forEach(function(contacto){
            contacto.classList.remove("active");
        });

        event.target.classList.add("active");

        contactoSeleccionado = event.target;

    }

});
//Enviar dinero
formTransferencia.addEventListener("submit", function(event){

    event.preventDefault();

    const montoTransferencia = Number(monto.value);

    if(contactoSeleccionado === null){

        alert("Seleccione un contacto.");

        return;
    }

    if(montoTransferencia <= 0){

        alert("Ingrese un monto válido.");

        return;
    }

    if(montoTransferencia > saldo){

        alert("Saldo insuficiente.");

        return;
    }

    saldo -= montoTransferencia;

    alert(`Transferencia realizada con éxito.

Contacto:
${contactoSeleccionado.innerText}

Monto:
$${montoTransferencia}

Nuevo saldo:
$${saldo}`);

    // Guardar saldo para mostrarlo en el menú principal
    localStorage.setItem("saldo", saldo);

    formTransferencia.reset();

    contactoSeleccionado.classList.remove("active");

    contactoSeleccionado = null;

});