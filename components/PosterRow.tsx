// components/PosterRow.tsx

"use client";

type Props = {
  title: string;
  movies: any[];
};

export default function PosterRow({ title, movies }: Props) {
  console.log(movies[0]);
  return (
    <div className="">
      <h2 className="WebFlix-heading">{title}</h2>

      {/* Scrollable Row */}
      <div className="scrollbar-hide flex space-x-5 overflow-x-scroll px-6 md:space-x-10">
        {movies.map(
          (movie, index) =>
            index < 10 && (
              <div
                key={movie.id}
                className="group relative min-h-[340px] min-w-[120px] cursor-pointer transition-transform duration-300 hover:z-10 hover:scale-105 md:min-w-[160px] lg:min-w-[200px]"
              >
                <Image
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title || "Movie Poster"}
                  width={200}
                  height={300}
                  className="h-[156px] w-full rounded-lg object-cover transition-transform duration-300 group-hover:shadow-xl md:h-[240px] lg:h-[300px]"
                  priority={index < 3}
                />
                <StrokeText
                  className="pointer-events-none absolute top-18 -left-4 text-[4rem] opacity-90 select-none md:top-24 md:-left-6 md:text-[6.5rem] lg:top-32 lg:-left-7 lg:text-[8rem]"
                  strokeColor="white"
                  strokeWidth="1.5px"
                >
                  {index + 1}
                </StrokeText>
              </div>
            ),
        )}
      </div>
    </div>
  );
}

import Image from "next/image";
// src/components/BorderedText.tsx
import React, { JSX } from "react";

type StrokeTextProps = {
  children: React.ReactNode;
  textColor?: string;
  strokeColor?: string;
  strokeWidth?: string;
  className?: string;
};

export const StrokeText = ({
  children,
  textColor = "black",
  strokeColor = "black",
  strokeWidth = "1px",
  className = "",
}: StrokeTextProps): JSX.Element => {
  return (
    <p
      className={`font-inter font-[800] ${className}`}
      style={{
        color: textColor,
        WebkitTextStroke: `${strokeWidth} ${strokeColor}`,
      }}
    >
      {children}
    </p>
  );
};
