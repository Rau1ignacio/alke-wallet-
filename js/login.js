$(document).ready(function(){

    $("#loginForm").submit(function(e){

        e.preventDefault();

        let usuario = $("#usuario").val();
        let password = $("#password").val();

        if(usuario === "admin" && password === "1234"){

            $("#mensaje")
                .removeClass("text-danger")
                .addClass("text-success")
                .text("Bienvenido...");

            setTimeout(function(){

                window.location.href = "menu.html";

            },1000);

        }else{

            $("#mensaje")
                .removeClass("text-success")
                .addClass("text-danger")
                .text("Usuario o contraseña incorrectos");

        }

    });

});