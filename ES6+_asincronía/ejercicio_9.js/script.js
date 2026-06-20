const randomId = Math.floor(Math.random() * 151) + 1;

fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
  .then((response) => response.json())
  .then((data) => {
    const image = data.sprites.other['official-artwork'].front_default;

    const imgElement = document.getElementById('pokemon-img');
    const nameElement = document.getElementById('pokemon-name');

    imgElement.src = image;
    imgElement.alt = data.name;
    nameElement.textContent = data.name;
  })
  .catch((error) => {
    console.error('Error al obtener el Pokemon:', error);
  });