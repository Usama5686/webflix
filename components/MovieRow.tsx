// components/MovieRow.tsx

"use client";

import Image from "next/image";

type Props = {
  title: string;
  movies: any[];
};

export default function MovieRow({ title, movies }: Props) {
  return (
    <div className="mb-5 md:mb-9 xl:mb-12">
      <h2 className="mb-1 text-xs font-medium text-gray-200 md:mb-3 md:text-xl lg:text-2xl xl:mb-4">
        {title}
      </h2>

      {/* Scrollable Row */}
      <div className="scrollbar-hide flex gap-1 overflow-x-scroll overflow-y-hidden">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="relative min-w-[160px] cursor-pointer transition-transform duration-300 hover:z-10 hover:scale-105 md:min-w-[200px] xl:min-w-[250px]"
          >
            <div className="relative h-[85px] w-full md:h-[116px] xl:h-[140px]">
              <Image
                src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`}
                alt={movie.title}
                fill
                sizes="(max-width: 768px) 160px, (max-width: 1280px) 200px, 250px"
                className="rounded-xs object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
