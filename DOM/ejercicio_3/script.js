const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ulPaises = document.createElement('ul');
for (let country of countries) {
    const li = document.createElement('li');
    li.textContent = country;
    ulPaises.appendChild(li);
}
document.body.appendChild(ulPaises);

const byeBye = document.querySelector('.fn-remove-me');
if (byeBye) byeBye.remove();

const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const printHereDiv = document.querySelector('[data-function="printHere"]');
const ulCoches = document.createElement('ul');
for (let car of cars) {
    const li = document.createElement('li');
    li.textContent = car;
    ulCoches.appendChild(li);
}
printHereDiv.appendChild(ulCoches);

const countryList = [
    {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
    {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
    {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
    {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
    {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

const btnRemoveLast = document.createElement('button');
btnRemoveLast.textContent = 'Eliminar último';
document.body.appendChild(btnRemoveLast);

for (let item of countryList) {
    const div = document.createElement('div');
    div.innerHTML = `<h4>${item.title}</h4><img src="${item.imgUrl}">`;

    const btnRemove = document.createElement('button');
    btnRemove.textContent = 'Eliminar este';
    btnRemove.addEventListener('click', () => div.remove());

    div.appendChild(btnRemove);
    document.body.appendChild(div);
}

btnRemoveLast.addEventListener('click', () => {
    const allDivs = document.querySelectorAll('body > div');
    const lastDiv = allDivs[allDivs.length - 1];
    if (lastDiv) lastDiv.remove();
});