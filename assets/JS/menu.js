const montoBalance = document.getElementById("montoBalance");

let saldo = Number(localStorage.getItem("saldo")) || 100000;
const saldo = Number(localStorage.getItem("saldo")) || 100000

montoBalance.innerText = saldo;