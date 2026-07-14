const formulario = document.getElementById("formLogin");

const email = document.getElementById("email");

const password = document.getElementById("password");

const mensaje = document.getElementById("mensaje");


formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const correoCorrecto = "admin@alkiwallet.cl";
    const passwordCorrecta = "1234";


    if(email.value === correoCorrecto && password.value === passwordCorrecta){

        mensaje.innerText = "✅ Inicio de sesión exitoso";
        mensaje.className = "text-success text-center mt-3";

        setTimeout(function(){

            window.location.href = "menu.html";

        },1500);

    }
    else{

        mensaje.innerText = "❌ Correo o contraseña incorrectos";
        mensaje.className = "text-danger text-center mt-3";

    }

});