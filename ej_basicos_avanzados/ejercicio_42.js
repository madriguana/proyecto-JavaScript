const fantasticFour = ["La antorcha humana", "Mr. Fantástico", "La mujer invisible", "La cosa"];

function swap(array, index1, index2) {
  // Guardamos el primer valor temporalmente
  let temp = array[index1];

  // Intercambiamos
  array[index1] = array[index2];
  array[index2] = temp;

  return array;
}

console.log("Intercambio de posiciones 0 y 3:", swap(fantasticFour, 0, 3));