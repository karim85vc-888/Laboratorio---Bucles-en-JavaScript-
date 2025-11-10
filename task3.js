// Refer to Task 3 in your Instructions to complete this task
     console.log("This is Task One!");

for (let numero = 1; numero <= 105; numero++) {
    
  
    if (numero % 3 === 0 && numero % 5 === 0) {
      console.log("FizzBuzz");
    }

    else if (numero % 3 === 0) {
      console.log("fizz");
    }
    else if (numero % 5 === 0) {
      console.log("buzz");
    } 
  else {console.log("numero es: " + numero);
  }
}
