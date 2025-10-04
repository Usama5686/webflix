// components/PosterRow.tsx

"use client";

type Props = {
  title: string;
  movies: any[];
};

export default function HomePosterRow({ title, movies }: Props) {
  console.log(movies[0]);
  return (
    <div className="">
      <h2 className="mb-1 text-xs font-medium text-gray-200 md:mb-3 md:text-xl lg:text-2xl">
        {title}
      </h2>

      {/* Scrollable Row */}
      <div className="scrollbar-hide flex h-[169px] space-x-1 overflow-x-scroll overflow-y-hidden px-6 md:h-[220px] xl:h-[270px] xl:-space-x-6">
        {movies.map(
          (movie, index) =>
            index < 10 && (
              <div key={movie.id} className="-mt-15 flex items-center">
                <StrokeText
                  className="pointer-events-none opacity-90"
                  strokeColor="#595959"
                  strokeWidth="4px"
                >
                  {index + 1}
                </StrokeText>
                <div className="relative top-1 -left-5 min-w-[76px] md:-left-7 md:min-w-[118px] xl:-left-12 xl:min-w-[146px]">
                  <Image
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title || "Movie Poster"}
                    width={200}
                    height={300}
                    className="h-[108px] w-full rounded-sm object-cover md:h-[168px] xl:h-[208px]"
                    priority={index < 3}
                  />
                </div>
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
      className={`font-inter text-[9rem] font-[800] md:text-[14.2rem] xl:text-[18rem] ${className}`}
      style={{
        color: textColor,
        WebkitTextStroke: `${strokeWidth} ${strokeColor}`,
      }}
    >
      {children}
    </p>
  );
};
