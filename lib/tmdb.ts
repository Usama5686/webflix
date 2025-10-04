// lib/tmdb.ts

const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchMovies(endpoint: string) {
  const res = await fetch(
    `${BASE_URL}${endpoint}?api_key=${process.env.TMDB_API_KEY}`,
  );
  if (!res.ok) throw new Error("Failed to fetch movies");
  return res.json();
}

export const movieAPI = {
  trending: () => fetchMovies("/trending/movie/week"),
  topRated: () => fetchMovies("/movie/top_rated"),
  popular: () => fetchMovies("/movie/popular"),
  upcoming: () => fetchMovies("/movie/upcoming"),
  trendingToday: () => fetchMovies("/trending/movie/day"),
  documentaries: () => fetchMovies("/discover/movie"),
};
