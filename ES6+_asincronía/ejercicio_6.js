const exams = [    
    {name: 'Yuyu Cabeza Crack', score: 5},    
    {name: 'Maria Aranda Jimenez', score: 1},    
    {name: 'Cristóbal Martínez Lorenzo', score: 6},    
    {name: 'Mercedez Regrera Brito', score: 7},    
    {name: 'Pamela Anderson', score: 3},    
    {name: 'Enrique Perez Lijó', score: 6},    
    {name: 'Pedro Benitez Pacheco', score: 8},    
    {name: 'Ayumi Hamasaki', score: 4},    
    {name: 'Robert Kiyosaki', score: 2},    
    {name: 'Keanu Reeves', score: 10}
];

// 6.1 Suma de todas las notas 

const totalScore = exams.reduce((acc, exam) => acc + exam.score, 0);
console.log("6.1 Suma total:", totalScore);

// 6.2 Suma de notas aprobadas (>= 5)
const approvedScore = exams.reduce((acc, exam) => {
    return exam.score >= 5 ? acc + exam.score : acc;
}, 0);
console.log("6.2 Suma aprobados:", approvedScore);

// 6.3 Media de todas las notas
const totalSum = exams.reduce((acc, exam) => acc + exam.score, 0);
const averageScore = totalSum / exams.length;
console.log("6.3 Media:", averageScore);