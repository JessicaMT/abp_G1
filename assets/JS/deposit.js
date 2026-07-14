let balanceInicial = 100_000;

const montoBalance = document.getElementById("montoBalance");


// manipulacion del elemento DOM

montoBalance.innerText = balanceInicial;

const formDeposito = document.getElementById("formDeposito");

formDeposito.addEventListener("submit", function(event){

    event.preventDefault();
    let montoDeposito = document.getElementById("monto").value;

    montoDeposito = Number(montoDeposito); 
    let balance = Number(montoBalance.innerText);
    let nuevoBalance = balance + montoDeposito;
    montoBalance.innerText = nuevoBalance;
    formDeposito.reset();
    alert(`Se agregó un total de: ${montoDeposito}, siendo su nuevo balance ${nuevoBalance}`)

});


