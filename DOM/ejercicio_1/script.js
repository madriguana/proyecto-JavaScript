// 1.1 Botón con clase .showme
const boton = document.querySelector('.showme');
console.log("1.1 Botón:", boton);

// 1.2 H1 con id #pillado
const titulo = document.querySelector('#pillado');
console.log("1.2 H1:", titulo);

// 1.3 Todos los párrafos (p)
const parrafos = document.querySelectorAll('p');
console.log("1.3 Párrafos:", parrafos);

// 1.4 Todos los elementos con clase .pokemon
const pokemons = document.querySelectorAll('.pokemon');
console.log("1.4 Pokemons:", pokemons);

// 1.5 Todos los elementos con atributo data-function="testMe"
const listaTestMe = document.querySelectorAll('[data-function="testMe"]');
console.log("1.5 TestMe:", listaTestMe);

// 1.6 El tercer personaje con atributo data-function="testMe"
console.log("1.6 Tercer personaje:", listaTestMe[2]);