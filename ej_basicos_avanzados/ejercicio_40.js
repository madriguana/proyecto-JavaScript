const mainCharacters = ["Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"];

function findArrayIndex(array, text) {
  return array.indexOf(text);
}

function removeItem(array, text) {
  let index = findArrayIndex(array, text);
  if (index !== -1) {
    array.splice(index, 1); // ¡Adiós al elemento!
  }
  return array;
}

console.log("Eliminando a Anakin:", removeItem(mainCharacters, "Anakin"));