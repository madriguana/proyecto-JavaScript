const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];

function removeDuplicates(list) {
  // 1. Creamos nuestro "cesto" vacío donde guardaremos los únicos
  let uniqueList = [];

  // 2. Recorremos toda nuestra lista original
  for (let item of list) {
    // 3. Comprobamos: ¿está este item ya en nuestro cesto?
    // !uniqueList.includes(item) significa "si NO está incluido"
    if (!uniqueList.includes(item)) {
      uniqueList.push(item); // Lo añadimos
    }
  }

  return uniqueList;
}

// Probamos la función
const resultado = removeDuplicates(duplicates);
console.log("Lista sin duplicados:", resultado);