const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist"
];

const container = document.querySelector('[data-function="albumList"]');

const ulElemento = document.createElement('ul');

for (let album of albums) {
    const liElemento = document.createElement('li');
    liElemento.textContent = album; 
    ulElemento.appendChild(liElemento); 
}

container.appendChild(ulElemento);