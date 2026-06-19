$(document).ready(function () {

    let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

    $("#tablaMovimientos").html("");

    if (movimientos.length === 0) {

        $("#tablaMovimientos").append(`
            <tr>
                <td colspan="3" class="text-center">
                    No existen movimientos.
                </td>
            </tr>
        `);

        return;
    }

    movimientos.forEach(function (movimiento) {

        $("#tablaMovimientos").append(`
            <tr>
                <td>${movimiento.fecha}</td>
                <td>${movimiento.tipo}</td>
                <td>${movimiento.monto}</td>
            </tr>
        `);

    });

});