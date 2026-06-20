const selectElement = document.getElementById('character-list');
const imageElement = document.querySelector('.character-image');
const API_URL = 'https://thronesapi.com/api/v2/Characters';

async function loadCharacters() {
    try {
        const response = await fetch(API_URL);
        const characters = await response.json();

        characters.forEach(char => {
            const option = document.createElement('option');
            option.value = char.imageUrl; 
            option.textContent = char.fullName;
            selectElement.appendChild(option);
        });
    } catch (error) {
        console.error("Error cargando personajes:", error);
    }
}

selectElement.addEventListener('change', (event) => {
    imageElement.src = event.target.value;
});

loadCharacters();