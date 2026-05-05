const API_KEY = "e14825e54e809cfce13ae27e047891fd";
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1&region=KR`;
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const movieGrid = document.querySelector("#movieGrid");
const statusMessage = document.querySelector("#statusMessage");

async function fetchNowPlayingMovies() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("영화 정보를 불러오지 못했습니다.");
    }

    const data = await response.json();
    renderMovies(data.results || []);
  } catch (error) {
    statusMessage.textContent = error.message;
    movieGrid.innerHTML = `<p class="empty-state">잠시 후 다시 시도해 주세요.</p>`;
  }
}

function renderMovies(movies) {
  movieGrid.innerHTML = "";

  if (movies.length === 0) {
    statusMessage.textContent = "표시할 영화가 없습니다.";
    movieGrid.innerHTML = `<p class="empty-state">현재 상영 중인 영화 정보를 찾을 수 없습니다.</p>`;
    return;
  }

  statusMessage.textContent = `${movies.length}개의 영화를 찾았습니다.`;

  movies.forEach((movie) => {
    const movieCard = document.createElement("article");
    movieCard.className = "movie-card";

    const posterPath = movie.poster_path
      ? `${IMAGE_BASE_URL}${movie.poster_path}`
      : "https://placehold.co/500x750/181818/b3b3b3?text=No+Poster";

    const posterWrap = document.createElement("div");
    posterWrap.className = "poster-wrap";

    const poster = document.createElement("img");
    poster.src = posterPath;
    poster.alt = `${movie.title} 포스터`;
    poster.loading = "lazy";

    const movieInfo = document.createElement("div");
    movieInfo.className = "movie-info";

    const movieTitle = document.createElement("h3");
    movieTitle.className = "movie-title";
    movieTitle.textContent = movie.title;

    posterWrap.appendChild(poster);
    movieInfo.appendChild(movieTitle);
    movieCard.append(posterWrap, movieInfo);

    movieGrid.appendChild(movieCard);
  });
}

fetchNowPlayingMovies();
