// Calculadora de propinas

function calcular_propinas(total_cuenta, porcentaje_propina) {
    return total_cuenta * (porcentaje_propina / 100);
}

const respuesta = calcular_propinas(100000, 15); 
console.log(`La propina es: $${respuesta}`);




