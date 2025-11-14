"use client";

import Link from "next/link";
import Image from "next/image";
import type { Movie } from "../../types/movie";

export default function MovieRow({
  movies,
  categoryTitle,
}: {
  movies: Movie[];
  categoryTitle?: string;
}) {
  return (
    <section className="py-4">
      {categoryTitle && <h3 className="text-lg font-semibold mb-2">{categoryTitle}</h3>}

      <div className="flex overflow-x-auto gap-3 py-2 scrollbar-hide">
        {movies.map((m) => (
          <Link key={m.id} href={`/movie/${m.id}`} className="min-w-[150px]">
            <div className="rounded overflow-hidden shadow-lg">
              <Image
                src={m.poster_path || m.backdrop_path || "/vercel.svg"}
                alt={m.title}
                width={150}
                height={225}
                className="object-cover"
              />
              <div className="p-2 bg-gray-900">
                <p className="text-sm font-medium">{m.title}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
