// simulacion de cajero automatico

function retirarDinero(saldo, monto) {
  if (monto > saldo) {
    return "Fondos insuficientes.";
  } else {
    saldo -= monto;
    return `Retiro exitoso. Saldo restante: $${saldo}`;
  }
}
let saldoCuenta = 500;
let montoRetiro = 1500;
let resultadoRetiro = retirarDinero(saldoCuenta, montoRetiro);
console.log(resultadoRetiro);

saldoCuenta = 5700;
montoRetiro = 500;
resultadoRetiro = retirarDinero(saldoCuenta, montoRetiro);
console.log(resultadoRetiro);
