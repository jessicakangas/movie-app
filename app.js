"use strict";
console.log("Movie App starter...");

const movies = [
  {
    title: "Inception",
    year: 2010,
    rating: 8.8,
    genre: "Sci-Fi",    
    image: "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
  },
  {
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    genre: "Sci-Fi",
    image: "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",  
  },
  {
    title: "Interstellar",
    year: 2014,
    rating: 8.6,
    genre: "Sci-Fi",    
    image: "https://fc04.deviantart.net/fs71/f/2014/045/a/2/interstellar_by_visuasys-d6ibj30.jpg",
  },
  {
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    genre: "Action",
    image: "https://m.media-amazon.com/images/I/91KkWf50SoL._AC_UF894,1000_QL80_.jpg",
  },

    {
    title: "Titanic",
    year: 1997,
    rating: 8.0,
    genre: "Drama",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/1/18/Titanic_%281997_film%29_poster.png/250px-Titanic_%281997_film%29_poster.png",
  },

    {
    title: "The Notebook ",
    year: 2004,
    rating: 7.8,
    genre: "Romance",
    image: "https://m.media-amazon.com/images/M/MV5BZjE0ZjgzMzYtMTAxYi00NGMzLThmZDktNzFlMzA2MWRmYWQ0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
  },

    {
    title: "The Green Mile",
    year: 1999,
    rating: 8.0,
    genre: "Fantasy-drama",
    image: "https://m.media-amazon.com/images/M/MV5BYzdmZTUyYWEtM2I5OS00ODI0LWIwYTYtM2EwMjk5MTk4NGZkXkEyXkFqcGc@._V1_.jpg",
  },

  {
    title: "Forrest Gump",
    year: 1994,
    rating: 9.0,
    genre: "Drama",
    image: "https://m.media-amazon.com/images/S/pv-target-images/22b7552b329aa7d1718ef2be6f046637d3dfebc9e1f972c38b90abc1fb1ef489.jpg",
  }
  
];


const movieList = document.querySelector("#movie-list");

showMovies();

function showMovies() {
  movieList.innerHTML = "";

  for (const movie of movies) {
    showMovie(movie);
  }
}

function showMovie(movie) {
  const highlightClass = movie.rating >= 8.5 ? "movie-card--highlight" : "";

  const html = /* html */ `
    <article class="movie-card ${highlightClass}">
      <img class="movie-image" src="${movie.image}" alt="${movie.title}">
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>År: ${movie.year}</p>
        <p>Rating: ${movie.rating}</p>
      </div>
    </article>
  `;

  movieList.insertAdjacentHTML("beforeend", html);
} 



