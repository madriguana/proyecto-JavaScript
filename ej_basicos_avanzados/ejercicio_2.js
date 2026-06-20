const jedi = {nombre: "Luke Skywalker", edad: 19};

// Modificamos la propiedad 'edad' del objeto accediendo a ella mediante el punto (.)
jedi.edad = 25;

// Declaramos las variables con la información solicitada
let nombre = "Leia";
let apellido = "Organa";
let edad = 20;

// Utilizamos el operador '+' para concatenar los strings (textos) con los valores de las variables
console.log("Soy " + nombre + " " + apellido + ", tengo " + edad + " años y soy una princesa de Alderaan.");

const sable1 = {nombre: "Shoto de Yoda", precio: 1500};
const sable2 = {nombre: "Sable de Darth Vader", precio: 2000};

// Sumamos el valor de la propiedad 'precio' de ambos objetos y lo guardamos en una nueva variable
let precioTotalSables = sable1.precio + sable2.precio;

// Imprimimos el resultado final por consola
console.log("El precio total de los sables es:", precioTotalSables);

let precioBaseGlobal = 10000;

// Reasignamos el valor de la variable global a 25.000 como pedía el ejercicio
precioBaseGlobal = 25000;

const nave1 = {nombre: "Ala-X", precioBase: 50000, precioFinal: 60000};
const nave2 = {nombre: "Halcón Milenario", precioBase: 70000, precioFinal: 80000};

// Sumamos el nuevo precioBaseGlobal al precioBase original de cada nave y actualizamos su precioFinal
nave1.precioFinal = nave1.precioBase + precioBaseGlobal;
nave2.precioFinal = nave2.precioBase + precioBaseGlobal;

// Mostramos los objetos modificados por consola para verificar el cambio
console.log(nave1);
console.log(nave2);