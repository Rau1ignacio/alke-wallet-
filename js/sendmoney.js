$(document).ready(function () {

    let saldo = Number(localStorage.getItem("saldo")) || 500000;

    $("#enviar").click(function () {

        let contacto = $("#contacto").val();

        let monto = Number($("#monto").val());

        if (monto <= 0) {

            $("#mensaje")
                .removeClass("text-success")
                .addClass("text-danger")
                .text("Ingrese un monto válido.");

            return;
        }

        if (monto > saldo) {

            $("#mensaje")
                .removeClass("text-success")
                .addClass("text-danger")
                .text("Saldo insuficiente.");

            return;
        }

        saldo -= monto;

        localStorage.setItem("saldo", saldo);

        let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

        movimientos.push({

            fecha: new Date().toLocaleDateString("es-CL"),
            tipo: "Transferencia a " + contacto,
            monto: "-$" + monto.toLocaleString("es-CL")

        });

        localStorage.setItem("movimientos", JSON.stringify(movimientos));

        $("#mensaje")
            .removeClass("text-danger")
            .addClass("text-success")
            .text("Transferencia realizada correctamente.");

        $("#monto").val("");

    });

});