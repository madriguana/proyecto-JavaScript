const starWarsMovies = [
  { title: 'A New Hope', releaseYear: 1977 },
  { title: 'The Empire Strikes Back', releaseYear: 1980 },
  { title: 'Return of the Jedi', releaseYear: 1983 },
  { title: 'The Phantom Menace', releaseYear: 1999 },
  { title: 'Attack of the Clones', releaseYear: 2002 },
  { title: 'Revenge of the Sith', releaseYear: 2005 },
  { title: 'The Force Awakens', releaseYear: 2015 },
  { title: 'The Last Jedi', releaseYear: 2017 },
  { title: 'The Rise of Skywalker', releaseYear: 2019 },
  { title: 'Rogue One', releaseYear: 2016 },
  { title: 'Solo', releaseYear: 2018 }
];

const moviesByDecade = {};

for (let movie of starWarsMovies) {
  // Calculamos la década eliminando el último dígito
  // Si es 1977 / 10 = 197.7 -> floor = 197 -> * 10 = 1970
  const decade = Math.floor(movie.releaseYear / 10) * 10;

  // Si la década no existe en nuestro objeto, creamos un array vacío
  if (!moviesByDecade[decade]) {
    moviesByDecade[decade] = [];
  }

  // Añadimos la película a su década correspondiente
  moviesByDecade[decade].push(movie);
}

console.log("Películas agrupadas por década:", moviesByDecade);