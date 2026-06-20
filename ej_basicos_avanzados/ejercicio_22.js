const fruits = ["Strawberry", "Banana", "Orange", "Apple"];
const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];

let fruitIndex = 0;

for (let meal of foodSchedule) {
    if (meal.isVegan === false) {
        meal.name = fruits[fruitIndex]; 
        meal.isVegan = true;           

        fruitIndex++;
    }
}

console.log("Menú planificado:", foodSchedule);