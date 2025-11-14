import type { Metadata } from "next";
import { getMovieById } from "../../../lib/tmdb";
import Image from "next/image";

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const movie = await getMovieById(Number(params.id));
  return {
    title: movie?.title ?? "Movie",
    description: movie?.overview ?? "",
  };
}

export default async function MoviePage({ params }: { params: { id: string } }) {
  const movie = await getMovieById(Number(params.id));
  if (!movie) return <div className="p-6">Movie not found</div>;

  return (
    <main className="p-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <div className="rounded overflow-hidden">
            <Image
              src={movie.poster_path || movie.backdrop_path || "/vercel.svg"}
              alt={movie.title}
              width={400}
              height={600}
              className="object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="text-gray-300 mt-3">{movie.overview}</p>

          <div className="mt-4 text-sm text-gray-400">
            <div>Release date: {movie.release_date}</div>
            <div>Runtime: {movie.runtime ? `${movie.runtime} min` : "N/A"}</div>
            <div>
              Genres: {movie.genres?.map((g) => g.name).join(", ") ?? "N/A"}
            </div>
            <div>Rating: {movie.vote_average ?? "N/A"}</div>
          </div>
        </div>
      </div>
    </main>
  );
}
