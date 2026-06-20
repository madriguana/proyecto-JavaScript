const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
};

function getCapital(country) {
  if (capitals[country]) {
    return capitals[country];
  } else {
    return "Lo siento, no tengo registrada la capital de " + country;
  }
}

console.log(getCapital('Spain'));    // Debería imprimir: Madrid
console.log(getCapital('Japan'));    // Debería imprimir: El mensaje de error