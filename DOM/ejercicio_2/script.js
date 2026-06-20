

// 2.1 Inserta dinamicamente en un html un div vacio
const todosLosDiv = document.querySelectorAll('div');

const divVacio = document.createElement('div');
document.body.appendChild(divVacio);

// 2.2 Inserta dinamicamente un div que contenga una p
const divConP = document.createElement('div');
const pDentro = document.createElement('p');
divConP.appendChild(pDentro);
document.body.appendChild(divConP);

// 2.3 Inserta dinamicamente un div que contenga 6 p utilizando un loop
const divCon6P = document.createElement('div');
for (let i = 0; i < 6; i++) {
    const p = document.createElement('p');
    divCon6P.appendChild(p);
}
document.body.appendChild(divCon6P);

// 2.4 Inserta dinamicamente en un html una p con el texto 'Soy dinámico!'
const pDinamico = document.createElement('p');
pDinamico.textContent = 'Soy dinámico!';
document.body.appendChild(pDinamico);

// 2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'
const h2Insert = document.querySelector('.fn-insert-here');
h2Insert.textContent = 'Wubba Lubba dub dub';

// 2.6 Basandote en el array crea una lista ul > li
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ul = document.createElement('ul');
for (let app of apps) {
    const li = document.createElement('li');
    li.textContent = app;
    ul.appendChild(li);
}
document.body.appendChild(ul);

// 2.7 Elimina todos los nodos que tengan la clase .fn-remove-me
const nodosAEliminar = document.querySelectorAll('.fn-remove-me');
for (let nodo of nodosAEliminar) {
    nodo.remove();
}

// 2.8 Inserta una p con 'Voy en medio!' entre los dos div

const pEnMedio = document.createElement('p');
pEnMedio.textContent = 'Voy en medio!';
document.body.insertBefore(pEnMedio, todosLosDiv[1]);

// 2.9 Inserta p con 'Voy dentro!', dentro de todos los div con la clase .fn-insert-here
const divsInsert = document.querySelectorAll('div.fn-insert-here');
for (let div of divsInsert) {
    const pInside = document.createElement('p');
    pInside.textContent = 'Voy dentro!';
    div.appendChild(pInside);
}