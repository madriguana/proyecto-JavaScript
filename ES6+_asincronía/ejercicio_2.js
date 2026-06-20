//   2.1: Copia de array con spread 
const pointsList = [32, 54, 21, 64, 75, 43];
const pointsListCopy = [...pointsList];
console.log("2.1:", pointsListCopy);

//  2.2: Copia de objeto con spread 
const toy = { name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor' };
const toyCopy = { ...toy };
console.log("2.2:", toyCopy);

//   2.3: Juntar arrays con spread 
const pointsListA = [32, 54, 21, 64, 75, 43];
const pointsList2 = [54, 87, 99, 65, 32];
const combinedPoints = [...pointsListA, ...pointsList2];
console.log("2.3:", combinedPoints);

//  2.4: Fusionar objetos con spread 
const toyOriginal = { name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor' };
const toyUpdate = { lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk'] };
const fullToy = { ...toyOriginal, ...toyUpdate };
console.log("2.4:", fullToy);

// 2.5: Copia eliminando la posición 2 ---
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const colorsCopy = [...colors.slice(0, 2), ...colors.slice(3)];
console.log("2.5:", colorsCopy);