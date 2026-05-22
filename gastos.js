const ListasGastos = [];

const formulario = document.getElementById("formGasto");
const nombre = document.getElementById("nombreGasto");
const monto = document.getElementById("montoGasto");
const error = document.getElementById("error");
const total = document.getElementById("totalGastos");

window.onload = function() {

    const datosGuardados = localStorage.getItem("ListaGatos");

    if (datosGuardados != null) {
        ListasGastos = JSON.parse(datosGuardados);
        mostarTotal();
    }
};

formulario.addEventListener("submit", function(evento) {
    event.preventDefault();

    const nombreGasto = nombre.value;
    const montoGasto = Number(monto.value);

    if (nombreGasto.length < 3) {
        error.textContent = "El nombre de lo que gasto debe tener al menos 3 caracteres";
        return;
    }

    if (montoGasto <= 0) {
        error.textContent = "Su monto debe ser mayor a 0";
        return;
    }
    error.textContent = "";

    const gasto = {
        nombre: nombreGasto,
        monto: montoGasto
    };

    ListasGastos.push(gasto);
    localStorage.setItem("ListaGatos", JSON.stringify(ListasGastos));
    mostarTotal();

    formulario.reset();
});

function mostarTotal() {
    const total = 0;

    for (const i = 0; i < ListasGastos.length; i++) {
        total = ListasGastos[i].monto;
    }

    document.getElementById("totalDisplay").textContent = total;
}
