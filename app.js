//Primera parte
console.log("Bienvenido a la Aplicación de Consola");
console.log("Módulo 3 - Fundamentos de programación en JavaScript");

let nombreUsuario = prompt("¿Cuál es tu nombre?");

alert("¡Hola " + nombreUsuario + "! Bienvenido/a a la aplicación.");

console.log("Usuario ingresado: " + nombreUsuario);

//Segunda parte

const TITULO_SECCION = "Calculadora básica";
console.log(TITULO_SECCION);

let numero1 = prompt("Ingresa el primer número:");
let numero2 = prompt("Ingresa el segundo número:");

numero1 = Number(numero1);
numero2 = Number(numero2);

if (isNaN(numero1) || isNaN(numero2)) {
  console.log("Error: debes ingresar valores numéricos válidos.");
} else {
  console.log("Número 1: " + numero1);
  console.log("Número 2: " + numero2);

  let suma = numero1 + numero2;
  let resta = numero1 - numero2;
  let multiplicacion = numero1 * numero2;
  let division = numero2 !== 0 ? numero1 / numero2 : "No se puede dividir por 0";

  console.log("Suma: " + suma);
  console.log("Resta: " + resta);
  console.log("Multiplicación: " + multiplicacion);
  console.log("División: " + division);

  if (numero1 > numero2) {
    console.log("El primer número es mayor.");
  } else if (numero2 > numero1) {
    console.log("El segundo número es mayor.");
  } else {
    console.log("Ambos números son iguales.");
  }

  let operacionElegida = prompt("¿Qué operación quieres ver? (suma, resta, multiplicacion, division)");

  switch (operacionElegida) {
    case "suma":
      console.log("Resultado de la suma: " + suma);
      break;
    case "resta":
      console.log("Resultado de la resta: " + resta);
      break;
    case "multiplicacion":
      console.log("Resultado de la multiplicación: " + multiplicacion);
      break;
    case "division":
      console.log("Resultado de la división: " + division);
      break;
    default:
      console.log("Operación no reconocida.");
  }
}

//tercera parte
console.log("=== Sección: Arreglos y ciclos ===");

let listaNumeros = [12, 7, 25, 3, 18, 9, 30, 4];
console.log("Arreglo original: " + listaNumeros);

console.log("Recorriendo con for:");
for (let i = 0; i < listaNumeros.length; i++) {
  console.log("Elemento " + i + ": " + listaNumeros[i]);
}

console.log("Recorriendo con while:");
let indice = 0;
while (indice < listaNumeros.length) {
  console.log("Elemento " + indice + ": " + listaNumeros[indice]);
  indice++;
}

function filtrarMayoresA(arreglo, limite) {
  let resultado = [];
  for (let i = 0; i < arreglo.length; i++) {
    if (arreglo[i] > limite) {
      resultado.push(arreglo[i]);
    }
  }
  return resultado;
}

let numerosMayores = filtrarMayoresA(listaNumeros, 10);
console.log("Números mayores a 10: " + numerosMayores);

//Cuarta parte
console.log("=== Sección: Funciones ===");

function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return "No se puede dividir por 0";
  }
  return a / b;
}

function calcularTodo(a, b) {
  console.log("Calculando todas las operaciones para " + a + " y " + b + ":");
  console.log("Suma: " + sumar(a, b));
  console.log("Resta: " + restar(a, b));
  console.log("Multiplicación: " + multiplicar(a, b));
  console.log("División: " + dividir(a, b));
}

calcularTodo(20, 5);

calcularTodo(numero1, numero2);

//Quinta parte
console.log("=== Sección: Objetos ===");

let calculadora = {
  nombre: "Calculadora Módulo 3",
  version: "1.0",

  operar: function(a, b, tipoOperacion) {
    switch (tipoOperacion) {
      case "suma":
        return sumar(a, b);
      case "resta":
        return restar(a, b);
      case "multiplicacion":
        return multiplicar(a, b);
      case "division":
        return dividir(a, b);
      default:
        return "Operación no válida";
    }
  }
};

console.log(calculadora.nombre + " v" + calculadora.version);
console.log("Resultado (suma con método del objeto): " + calculadora.operar(8, 4, "suma"));
console.log("Resultado (división con método del objeto): " + calculadora.operar(8, 4, "division"));

let historialOperaciones = [
  { operacion: "suma", valor1: 10, valor2: 5, resultado: sumar(10, 5) },
  { operacion: "resta", valor1: 10, valor2: 5, resultado: restar(10, 5) },
  { operacion: "multiplicacion", valor1: 10, valor2: 5, resultado: multiplicar(10, 5) },
  { operacion: "division", valor1: 10, valor2: 5, resultado: dividir(10, 5) }
];

console.log("Historial de operaciones (con forEach):");
historialOperaciones.forEach(function(item) {
  console.log(item.operacion + ": " + item.valor1 + " y " + item.valor2 + " = " + item.resultado);
});

let resumenOperaciones = historialOperaciones.map(function(item) {
  return "Operación [" + item.operacion + "] dio como resultado: " + item.resultado;
});

console.log("Resumen de operaciones (con map):");
console.log(resumenOperaciones);