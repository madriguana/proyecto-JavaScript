const numbers = [12, 21, 38, 5, 45, 37, 6];

function average(numberList) {
  let sumaTotal = 0;
  for (let number of numberList) {
    sumaTotal += number;
  }

  // 2. Ahora dividimos esa suma total entre el número de elementos
 
  let promedio = sumaTotal / numberList.length;

  return promedio;
}

const resultado = average(numbers);
console.log("El promedio es:", resultado);