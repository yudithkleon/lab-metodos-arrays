// Buscar productos en Inventario
const inventario = [
    {nombre: "camisa", precio:20},
     {nombre: "pantalon", precio:30}, 
     {nombre: "zapatos", precio:50}
    ];

function buscarProducto(nombre) {
   const producto = inventario.find(item => item.nombre === nombre);
   if (producto) {
       return `El precio de ${nombre} es $${producto.precio}`;
   } else {
       return `Producto ${nombre} no encontrado en el inventario.`;
   }
}

let resultado = buscarProducto("pantalon");
console.log(resultado);

resultado = buscarProducto("sombrero");
console.log(resultado);