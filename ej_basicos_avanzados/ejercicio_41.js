function rollDice(faces) {
  // Math.random() * faces da un número de 0 a (caras-1)
  // Sumamos 1 para que el dado vaya de 1 hasta el número de caras
  return Math.floor(Math.random() * faces) + 1;
}

console.log("Dado de 6 caras:", rollDice(6));
console.log("Dado de 20 caras:", rollDice(20));