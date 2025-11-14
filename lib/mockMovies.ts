import type { Movie, MovieDetail } from "../types/movie";

export const mockMovies: Movie[] = [
  {
    id: 101,
    title: "The Great Escape",
    overview:
      "An epic tale of determination and adventure across vast landscapes.",
    poster_path:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=400&q=80&auto=format&fit=crop",
    backdrop_path:
      "https://images.unsplash.com/photo-1505682634904-d7c03fbf5e1f?w=1200&q=80&auto=format&fit=crop",
    release_date: "2022-08-10",
    vote_average: 7.8,
  },
  {
    id: 102,
    title: "Midnight City",
    overview: "A neon-driven mystery that follows a band of unlikely heroes.",
    poster_path:
      "https://images.unsplash.com/photo-1517604931442-7c1b2f3f5c2f?w=400&q=80&auto=format&fit=crop",
    backdrop_path:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1200&q=80&auto=format&fit=crop",
    release_date: "2021-11-05",
    vote_average: 8.1,
  },
  {
    id: 103,
    title: "Ocean Whisper",
    overview: "A quiet drama about family, loss and the sea.",
    poster_path:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80&auto=format&fit=crop",
    backdrop_path:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80&auto=format&fit=crop",
    release_date: "2020-06-22",
    vote_average: 7.0,
  },
  {
    id: 104,
    title: "Skybound",
    overview: "High-flying action set against breathtaking vistas.",
    poster_path:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&q=80&auto=format&fit=crop",
    backdrop_path:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&q=80&auto=format&fit=crop",
    release_date: "2023-02-14",
    vote_average: 8.4,
  },
];

export const mockMovieDetails: MovieDetail[] = [
  {
    id: 101,
    title: "The Great Escape",
    overview:
      "An epic tale of determination and adventure across vast landscapes.",
    poster_path:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=400&q=80&auto=format&fit=crop",
    backdrop_path:
      "https://images.unsplash.com/photo-1505682634904-d7c03fbf5e1f?w=1200&q=80&auto=format&fit=crop",
    release_date: "2022-08-10",
    vote_average: 7.8,
    genres: [
      { id: 1, name: "Adventure" },
      { id: 2, name: "Drama" },
    ],
    runtime: 128,
  },
  {
    id: 102,
    title: "Midnight City",
    overview: "A neon-driven mystery that follows a band of unlikely heroes.",
    poster_path:
      "https://images.unsplash.com/photo-1517604931442-7c1b2f3f5c2f?w=400&q=80&auto=format&fit=crop",
    backdrop_path:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1200&q=80&auto=format&fit=crop",
    release_date: "2021-11-05",
    vote_average: 8.1,
    genres: [
      { id: 3, name: "Thriller" },
      { id: 4, name: "Mystery" },
    ],
    runtime: 110,
  },
  {
    id: 103,
    title: "Ocean Whisper",
    overview: "A quiet drama about family, loss and the sea.",
    poster_path:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80&auto=format&fit=crop",
    backdrop_path:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80&auto=format&fit=crop",
    release_date: "2020-06-22",
    vote_average: 7.0,
    genres: [{ id: 2, name: "Drama" }],
    runtime: 95,
  },
  {
    id: 104,
    title: "Skybound",
    overview: "High-flying action set against breathtaking vistas.",
    poster_path:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&q=80&auto=format&fit=crop",
    backdrop_path:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&q=80&auto=format&fit=crop",
    release_date: "2023-02-14",
    vote_average: 8.4,
    genres: [
      { id: 5, name: "Action" },
      { id: 1, name: "Adventure" },
    ],
    runtime: 142,
  },
];
