class MovieExploarer {
  constructor() {
    this.API_KEY = "your-api-key";
    this.BASE_URL = "";
    this.IMAGE_BASE_URL = "";
    this.FALLBACK_IMAGE = this.genres = {};
    this.currentPage = 1;
    this.isSearching = false;
    this.currentFilters = {
      genre: "",
      year: "",
      sort: "",
    };
  }
  async loadTrendingMovies() {
    try {
      const response = await fetch(
        `${this.BASE_URL}/trending/movie/week?api_key=${this.API_KEY}`,
      );
      const data = await response.json();
      const trendingMovies = data.results.slice(0, 10);
      this.displayTrendingMovies(trendingMovies);
    } catch (error) {
      console.log("Error loading trending movies:", error);
      document.getElementById("trendingCarousel").innerHTML =
        `<div class="error">Failed to load trending movies</div>`;
    }
  }
  displayTrendingMovies(movies) {
    const carousel = document.getElementById("trendingCarousel");
    carousel.innerHTML = movies
      .map((movies, index) => this.createTrendingCard(movies, index + 1))
      .join("");
  }
  createTrendingCard(movie, rank) {
    const posterPath = movie.poster_path
      ? `${this.IMAGE_BASE_URL}${movie.poster_path}`
      : this.FALLBACK_IMAGE;

    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";
    const year = movie.release_date
      ? new Date(movie.release_date).getFullYear()
      : "TBA";
    return `
    <div class="trending-card">
    <img src="${posterPath}" alt="${movie.title}" class="movie-poster" loading="lazy" onerror="this.src='${this.FALLBACK_IMAGE}'">
    <div class="trending-rank">${rank}</div>
    <div class="trending-overplay">
      <div class="trending-title">${movie.title}</div>
      <div class="trending-details"><span class="trennding-year">${year}</pan></div>
    <span class="trennding-rating">${rating}</pan>
    </div>
    <div class="trending-genre">${this.genres}</div>
    </div>
    </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const app = new MovieExploarer();
});
