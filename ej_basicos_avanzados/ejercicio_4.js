const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"];
console.log("Array original:", aldeanos);

// 4.1  Saca a "Tendo" por consola (posición 3)
console.log("4.1 - Tendo:", aldeanos[3]);

// 4.2 Coloca en el último lugar a "Cervasio"
aldeanos.push("Cervasio");
console.log("4.2:", aldeanos);

// 4.3  Cambia el primer elemento por "Bambina"
aldeanos[0] = "Bambina";
console.log("4.3:", aldeanos);

// 4.4 Dale la vuelta a este array
aldeanos.reverse();
console.log("4.4:", aldeanos);

// 4.5 Cambia a "Narciso" por "Canela" 

const posicionNarciso = aldeanos.indexOf("Narciso");
if (posicionNarciso !== -1) {
    aldeanos[posicionNarciso] = "Canela";
}
console.log("4.5:", aldeanos);

// 4.6  Último elemento sin atacar la posición explícitamente
console.log("4.6 - Último elemento:", aldeanos[aldeanos.length - 1]);