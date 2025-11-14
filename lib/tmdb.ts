import type { Movie, MovieDetail } from "../types/movie";
import { mockMovies, mockMovieDetails } from "./mockMovies";

// Simple wrapper: if you add a TMDB_API_KEY in .env.local and implement the real fetch logic,
// this file is the place to switch to the live API. For now it returns mock data.

export async function getPopularMovies(): Promise<Movie[]> {
  // Simulate network latency
  await new Promise((r) => setTimeout(r, 50));
  return mockMovies;
}

export async function getMovieById(id: number): Promise<MovieDetail | null> {
  await new Promise((r) => setTimeout(r, 20));
  const found = mockMovieDetails.find((m) => m.id === id);
  return found ?? null;
}
