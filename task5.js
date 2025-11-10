// Refer to Task 5 in your Instructions to complete this task
// importamos la libreria prompt-sync
const prompt = require('prompt-sync')({ sigint: true });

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

 console.log("This is Task One!");

for (let numero = 1; numero <= limiteNumerico; numero++) {
   
    console.log("numero es: " + numero);
    
    if (numero % 3 === 0) {
      console.log("fizz");
    }
    else if (numero % 5 === 0) {
      console.log("buzz");
    } 
    if (numero % 3 === 0 && numero % 5 === 0) {
      console.log("FizzBuzz");
    }
     else if (numero % 7 === 0) {
      console.log("woof");
    }
    if (numero % 3 === 0 && numero % 7 === 0) {
      console.log("FizzWoof");
    }

    if (numero % 5 === 0 && numero % 7 === 0) {
      console.log("BuzzWoof");
    }
  
    if (numero % 3 === 0 && numero % 5 === 0 && numero % 7 === 0) {
      console.log("FizzBuzzWoof");
   } 
  }