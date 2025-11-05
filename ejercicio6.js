//Contador de palabras en un texto
function contarPalabras(texto) {
    const palabras = texto.trim().split(/\s+/);
    return palabras.length;
}

const textoEjemplo = "Hola Yudith, eres una estudiante de Generation de Desarrollo FullStack Java.";
const numeroDePalabras = contarPalabras(textoEjemplo);
console.log(`El número de palabras en el texto es: ${numeroDePalabras}`);