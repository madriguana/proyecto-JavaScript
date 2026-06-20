const names = ['Peter', 'Steve', 'Tony', 'Natasha', 'Clint', 'Logan', 'Xabier', 'Bruce', 'Peggy', 'Jessica', 'Marc'];

function nameFinder(nameList, nameToFind) {
  const index = nameList.indexOf(nameToFind);

  if (index !== -1) {
    return { found: true, position: index };
  } else {
    return false;
  }
}

console.log("¿Está Logan?", nameFinder(names, 'Logan')); // Debería salir la posición
console.log("¿Está Batman?", nameFinder(names, 'Batman')); // Debería salir false