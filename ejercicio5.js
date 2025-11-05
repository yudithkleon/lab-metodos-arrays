const usuarios = [
    { nombre: "Ana", edad: 42 },
    { nombre: "Yudith", edad: 38 },
    { nombre: "Melani", edad: 8 },
    { nombre: "Marta", edad: 16 },
    { nombre: "Sofía", edad: 25 }
];

function filtrarUsuariosPorEdad(usuarios, edadMinima) {
    return usuarios.filter(usuario => usuario.edad >= edadMinima);
}
const usuariosMayoresDe18 = filtrarUsuariosPorEdad(usuarios, 18);
console.log("Usuarios mayores de 18 años:", usuariosMayoresDe18);

const usuariosMayoresDe30 = filtrarUsuariosPorEdad(usuarios, 30);
console.log("Usuarios mayores de 30 años:", usuariosMayoresDe30);

