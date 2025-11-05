const prompt = require('prompt-sync')({ sigint: true });

const tasaUSD = 0.0004;
const tasaEUR = 0.00043;

function convertirMoneda(monto, monedaDestino) {
  if (monedaDestino === "USD") {
    return monto * tasaUSD;
  } else if (monedaDestino === "EUR") {
    return monto * tasaEUR;
  } else {
    return null;
  }
}


const monto = parseFloat(prompt("Ingrese el monto en pesos colombianos (COP):"));
const monedaDestino = prompt("Ingrese la moneda destino (USD o EUR):").toUpperCase();

const resultado = convertirMoneda(monto, monedaDestino);

if (resultado) {
  console.log(`${monto} COP equivalen a ${resultado.toFixed(2)} ${monedaDestino}`);
} else {
  console.log("Moneda no válida. Por favor ingrese 'USD' o 'EUR'.");
}