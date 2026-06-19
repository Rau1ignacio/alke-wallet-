$(document).ready(function () {

    let saldo = Number(localStorage.getItem("saldo")) || 500000;

    $("#saldo").text("$" + saldo.toLocaleString("es-CL"));

    $("#depositar").click(function () {

        let monto = Number($("#monto").val());

        if (monto <= 0) {

            $("#mensaje")
                .removeClass("text-success")
                .addClass("text-danger")
                .text("Ingrese un monto válido.");

            return;
        }

        saldo += monto;

        localStorage.setItem("saldo", saldo);

        let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

        movimientos.push({
            fecha: new Date().toLocaleDateString("es-CL"),
            tipo: "Depósito",
            monto: "+$" + monto.toLocaleString("es-CL")
        });

        localStorage.setItem("movimientos", JSON.stringify(movimientos));

        $("#saldo").text("$" + saldo.toLocaleString("es-CL"));

        $("#mensaje")
            .removeClass("text-danger")
            .addClass("text-success")
            .text("Depósito realizado correctamente.");

        $("#monto").val("");

    });

});