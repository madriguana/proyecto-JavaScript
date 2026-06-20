// 4.1 Solo mayores de 18
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const adults = ages.filter(age => age > 18);
console.log("4.1 Mayores de 18:", adults);

// 4.2 Solo números pares 
const evenAges = ages.filter(age => age % 2 === 0);
console.log("4.2 Pares:", evenAges);

//  4.3 League of Legends 
const streamers = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
const lolStreamers = streamers.filter(s => s.gameMorePlayed === 'League of Legends');
console.log("4.3 LoL Streamers:", lolStreamers);

//  4.4 Streamers con letra 'u' en el nombre 
const uStreamers = streamers.filter(s => s.name.toLowerCase().includes('u'));
console.log("4.4 Con 'u':", uStreamers);

// 4.5 'Legends' y mayúsculas
const legendsStreamers = streamers.filter(s => s.gameMorePlayed.includes('Legends'));
const formattedLegends = legendsStreamers.map(s => {
    if (s.age > 35) {
        return { ...s, gameMorePlayed: s.gameMorePlayed.toUpperCase() };
    }
    return s;
});
console.log("4.5 Legends filtrados y modificados:", formattedLegends);