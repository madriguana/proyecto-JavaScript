const numbers = [1, 2, 3, 5, 45, 37, 58];

function sumNumbers(numberList) {
  // 1. Iniciamos una variable en 0 para acumular la suma
  let sumaTotal = 0;

  // 2. Recorremos cada número del array
  for (let number of numberList) {
    // 3. Sumamos el número actual a nuestra variable acumuladora
    sumaTotal += number;
  }

  // 4. Devolvemos el resultado final
  return sumaTotal;
}


const resultado = sumNumbers(numbers);
console.log("La suma de todos los números es:", resultado);