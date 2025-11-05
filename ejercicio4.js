// Calcular promedio  de Notas
const notas = [85, 90, 78, 92, 88, 50];
function calcular_promedio(notas) {
    const suma = notas.reduce((acum, nota) => acum + nota, 0);
    return suma / notas.length;
}

const promedio = calcular_promedio(notas);
console.log(`El promedio de las notas es: ${promedio}`);