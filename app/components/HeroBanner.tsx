import Image from "next/image";
import { getPopularMovies } from "../../lib/tmdb";

export default async function HeroBanner() {
  const movies = await getPopularMovies();
  const movie = movies[0];
  if (!movie) return null;

  return (
    // Add an inline minHeight fallback so `next/image` with `fill` never computes a 0 height
    // (this helps when Tailwind styles are not yet applied during HMR/dev).
    <section
      className="relative w-full h-72 md:h-96 rounded-lg overflow-hidden"
      style={{ minHeight: 288 }}
    >
      {/* Use Image for LCP-friendly hero */}
      <Image
        src={movie.backdrop_path || movie.poster_path || "/vercel.svg"}
        alt={movie.title}
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent flex items-end p-6">
        <div>
          <h2 className="text-2xl md:text-4xl font-bold">{movie.title}</h2>
          <p className="text-sm md:text-base mt-2 max-w-xl text-gray-200">{movie.overview}</p>
        </div>
      </div>
    </section>
  );
}
