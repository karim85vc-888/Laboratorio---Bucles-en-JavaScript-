// Refer to Task 7 in your Instructions to complete this task
// importamos la libreria prompt-sync
console.log("This is Task One!");

const prompt = require('prompt-sync')({ sigint: true });

let resultados =[];

let buzzWords = ["Fizz", "Buzz", "Woof", "Bark", "Awoo", "Bang"];

let limiteNumerico;
do {
    // Pide al usuario que ingrese el número límite
    const limite = prompt('Ingresa el número límite para el bucle (Máx. 105): ');

    // Convierte la entrada de texto a un número entero
    limiteNumerico = parseInt(limite); 

    // Validación
    if (isNaN(limiteNumerico) || limiteNumerico <= 0) {
        console.log("⚠️ Entrada no válida. Por favor, ingresa un número entero positivo.");
    } else if (limiteNumerico > 105) {
        console.log("🛑 ¡Límite excedido! El número máximo permitido es 105. Intenta de nuevo.");
    }

} while (isNaN(limiteNumerico) || limiteNumerico <= 0 || limiteNumerico > 105);


for (let numero = 1; numero <= limiteNumerico; numero++) {
    console.log("numero es: " + numero);
    
    if (numero % 3 === 0) {
      //console.log("fizz"); 
        resultados.push("fizz")
      
    }
    else if (numero % 5 === 0) {1
      //console.log("buzz");
      resultados.push("buzz")
      
    } 
    if (numero % 3 === 0 && numero % 5 === 0) {
      //console.log("FizzBuzz");
      resultados.push("fizzBuzz")
      
    }
     else if (numero % 7 === 0) {
      //console.log("woof");
      resultados.push("Woof")
      
    }
    if (numero % 3 === 0 && numero % 7 === 0) {
      //console.log("FizzWoof");
      resultados.push("fizzWoof")
      
    }

    if (numero % 5 === 0 && numero % 7 === 0) {
      //console.log("BuzzWoof");
      resultados.push("BuzzWoof")
      
    }
  
    if (numero % 3 === 0 && numero % 5 === 0 && numero % 7 === 0) {
      //console.log("FizzBuzzWoof");
      resultados.push("fizzBuzzWoof")
      
   } 

   // --- Lógica de Primos Añadida (Se ejecuta SIEMPRE) ---
    
    if (esPrimo(numero)) {
        // Reemplazar el número primo con una palabra del arreglo buzzWords.
        // Usamos el operador % para recorrer el arreglo de forma cíclica.
        const buzzIndex = numero % buzzWords.length; 
        resultados.push(buzzWords[buzzIndex]);
    } else {
        // Si no es primo, agrega el número original al arreglo.
        // Esto se ejecutará incluso si ya se agregaron entradas de Fizz/Buzz/Woof arriba.
        resultados.push(numero);
    }
   
  }
   console.log("El arreglo tiene: " + resultados.length + " elementos");
   console.log("\n--- Muestra del Arreglo (Primeros 20 elementos) ---");
   console.log(resultados.slice(0, 20).join(', '));


   // --- Función para verificar si un número es primo ---
function esPrimo(numero) {
    if (numero <= 1) {
        return false;
    }
    // Solo necesitamos verificar divisores hasta la mitad del número
    for (let i = 2; i <= numero / 2; i++) {
        if (numero % i === 0) {
            return false;
        }
    }
    return true;
}

