// components/Hero.tsx

type Props = {
  movie: any;
};

export default function Hero({ movie }: Props) {
  return (
    <div className="relative z-20 mb-10 w-full text-gray-300">
      {/* Background Image */}
      <img
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        className="top-0 left-0 -z-10 h-full w-full object-cover"
      />
      {/* Overlay */}
      <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-t from-black via-black/50 to-transparent" />
      {/* Content */}
      <div className="absolute bottom-[30%] left-[4%] w-[clamp(150px,40vw,888px)]">
        <h1 className="sm mb-[clamp(4px,2vw,30px)] text-[clamp(20px,4vw,600px)] leading-[clamp(18px,4vw,80px)] font-bold">
          {movie.title}
        </h1>
        <p className="mb-[clamp(3px,2vw,30px)] line-clamp-3 w-[clamp(200px,40vw,600px)] text-[clamp(10px,2vw,20px)]">
          {movie.overview}
        </p>
        <div className="flex gap-1 text-[clamp(10px,2vw,20px)] md:gap-2 lg:gap-4">
          <button className="h-fit rounded bg-white px-[clamp(12px,2vw,72px)] py-[clamp(2px,1vw,10px)] font-semibold text-black hover:bg-gray-200">
            ▶ Play
          </button>
          <button className="h-fit rounded bg-gray-700/60 px-[clamp(12px,2vw,72px)] py-[clamp(2px,1vw,10px)] font-light text-white hover:bg-gray-700">
            ℹ More Info
          </button>
        </div>
      </div>
    </div>
  );
}
