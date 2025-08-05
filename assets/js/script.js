// Condicionales
const edad = 18;

if (edad >= 18) {
  console.log("Mayor de edad");
} else {
  console.log("Menor de edad");
}

console.log("Ahora con operador ternario");

// Operador ternario
const mensaje = edad >= 18 ? "Mayor de edad" : "Menor de edad";

console.log(mensaje);

// Métodos de arreglos
const nums = [1, 2, 3, 4, 5];

// Duplicar el valor de los numeros
// .map() aplica una funcion a todos y cada uno de los elementos.
const duplicados = nums.map((x) => x * 2);

console.log(`Arreglo original ${nums}`);
console.log(`Arreglo modifcado con map: ${duplicados}`);

// .filter() filtra elementos en base a una condicion
const pares = nums.filter((x) => x % 2 === 0);
console.log(pares);

function miFuncion() {
  console.log("");
}
