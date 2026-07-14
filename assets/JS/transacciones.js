
/*
<li class="list-group-item">Compra en Línea - $50.000</li>
 <li class="list-group-item">Depósito - $100.000</li>
 <li class="list-group-item">Transferencia recibida - $75.000</li>
<li class="list-group-item">Compra en línea - $1.050.000</li>
<li class="list-group-item">Depósito misma cuenta - $7.575.000</li>
<li class="list-group-item">Transferencia recibida - $575.000</li>
*/

//Historial de transacciones
let transacciones = [
    {id: 1, glosa: "Compra en línea", monto: 50000},
    {id: 2, glosa: "Depósito", monto: 100000},
    {id: 3, glosa: "Transferencia recibida", monto: 75000},
    {id: 4, glosa: "Compra en línea", monto: 75000},
];

// Capturamos la lista del DOM
const listaTransaccionesEl = document.getElementById("listaTransacciones");

// Variable donde guardaremos los <li>
let elementosLi = "";

// Recorremos el arreglo
for (let transaccion of transacciones) {
    elementosLi += `
        <li class="list-group-item">
            ${transaccion.glosa} - $${transaccion.monto}
        </li>
    `;
}

// Mostrar en la página
listaTransaccionesEl.innerHTML = elementosLi;