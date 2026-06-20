const avengers = ["Hulk", "Thor", "Iron Man", "Captain A.", "Spiderman", "Captain M."];

function findLongestWord(stringList) {
  let longestWord = "";

 
  for (let word of stringList) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }
  return longestWord;
}


const resultado = findLongestWord(avengers);
console.log("La palabra más larga es:", resultado);