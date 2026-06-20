const streamers = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];


const inputElement = document.querySelector('[data-function="toFilterStreamers"]');

inputElement.addEventListener('input', (event) => {
    const filterText = event.target.value.toLowerCase();

    const filteredStreamers = streamers.filter(s => 
        s.name.toLowerCase().includes(filterText)
    );

    console.log("Streamers encontrados:", filteredStreamers);
});