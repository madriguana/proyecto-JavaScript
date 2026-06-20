const videogames = [    
    {name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5},    
    {name: 'Assasins Creed Valhalla', genders: ['Aventura', 'RPG'], score: 4.5},    
    {name: 'The Last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8},    
    {name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5},    
    {name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5},    
    {name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10}
];

// 1. Filtramos los juegos que incluyen 'RPG' en su array de genders
const rpgGames = videogames.filter(game => game.genders.includes('RPG'));

// 2. Usamos reduce para sumar los scores de esos juegos filtrados
const totalScore = rpgGames.reduce((acc, game) => acc + game.score, 0);

// 3. Calculamos la media
const averageScore = totalScore / rpgGames.length;

console.log("Juegos RPG filtrados:", rpgGames);
console.log("Nota media de los juegos RPG:", averageScore);