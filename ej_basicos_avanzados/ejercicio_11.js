const mixedElements = [6, 1, "Marvel", 1, "hamburguesa", "10", "Prometeo", 8, "Hola mundo"];

function averageWord(list) {
  let totalSum = 0;

  for (let element of list) {
    if (typeof element === 'number') {
      totalSum += element;
    } else if (typeof element === 'string') {
      // Use eso así, si es string, sumamos la longitud de la cadena
      totalSum += element.length;
    }
  }

  return totalSum / list.length;
}


const resultado = averageWord(mixedElements);
console.log("El promedio mezclado es:", resultado);