//  3.1 Devolver nombres 
const users1 = [{id: 1, name: 'Abel'}, {id:2, name: 'Julia'}, {id:3, name: 'Pedro'}, {id:4, name: 'Amanda'}];
const userNames = users1.map(user => user.name);
console.log("3.1:", userNames);

//  3.2 Nombres que empiezan por 'A' a 'Anacleto' 
const users2 = [{id: 1, name: 'Abel'}, {id:2, name: 'Julia'}, {id:3, name: 'Pedro'}, {id:4, name: 'Amanda'}];
const modifiedNames = users2.map(user => {
    return user.name.startsWith('A') ? 'Anacleto' : user.name;
});
console.log("3.2:", modifiedNames);

// 3.3 Añadir ' (Visitado)' si isVisited es true 
const cities = [
    {isVisited: true, name: 'Tokyo'},
    {isVisited: false, name: 'Madagascar'},
    {isVisited: true, name: 'Amsterdam'},
    {isVisited: false, name: 'Seul'}
];
const formattedCities = cities.map(city => {
    return city.isVisited ? city.name + ' (Visitado)' : city.name;
});
console.log("3.3:", formattedCities);