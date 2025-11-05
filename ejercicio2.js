// Validar contraseña
function validarContrasena(contrasena) {
      const caracteres = contrasena.split('');

    const tieneLongitudValida = contrasena.length >= 8;
    const tieneNumero = caracteres.some(char => !isNaN(char) && char !== ' ');
    const tieneMayuscula = caracteres.some(char => char === char.toUpperCase() && isNaN(char));

    if(tieneLongitudValida && tieneNumero && tieneMayuscula){
        return "Si es valida..";
    }else{
        return "No es incorrecta..";
    }

   
    
}

let esValida = validarContrasena("miContrasena123");
console.log(`¿La contraseña es válida? ${esValida}`);

esValida = validarContrasena("miotracontraseña");
console.log(`¿La contraseña es válida? ${esValida}`);

esValida = validarContrasena("123456789");
console.log(`¿La contraseña es válida? ${esValida}`);

esValida = validarContrasena("hola");
console.log(`¿La contraseña es válida? ${esValida}`);