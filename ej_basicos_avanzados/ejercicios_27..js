const cartoons = [  
  { name: 'Bugs Bunny', debut: 1938 },  
  { name: 'SpongeBob SquarePants', debut: 1999 },  
  { name: 'Tom and Jerry', debut: 1940 },  
  { name: 'Mickey Mouse', debut: 1928 },  
  { name: 'Scooby-Doo', debut: 1969 },  
  { name: 'The Flintstones', debut: 1960 },  
  { name: 'Batman: The Animated Series', debut: 1992 },  
  { name: 'The Simpsons', debut: 1989 },  
  { name: 'Pokémon', debut: 1997 },  
  { name: "Dexter's Laboratory", debut: 1996 }
];

// 1. Iniciamos una variable con el primer elemento como candidato a "más antiguo"
let oldestCartoon = cartoons[0];

// 2. Iteramos por cada dibujo animado
for (let cartoon of cartoons) {
  // 3. Comparamos el año de debut actual con el de nuestra variable guardada
  if (cartoon.debut < oldestCartoon.debut) {
    // Si encontramos uno más antiguo, lo guardamos como nuevo candidato
    oldestCartoon = cartoon;
  }
}

// 4. Imprimimos el nombre resultante
console.log("El dibujo animado más antiguo es:", oldestCartoon.name);