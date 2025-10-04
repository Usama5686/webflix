// src/app/page.tsx
"use server";

import { redirect } from "next/navigation";
import Hero from "../../components/Hero";
import MovieRow from "../../components/MovieRow";

import { movieAPI } from "../../lib/tmdb";

import { getUserServer } from "../../utils/getUserServer";
import HomePosterRow from "../../components/HomePosterRow";
export default async function HomePage() {
  const trending = await movieAPI.trending();
  const popular = await movieAPI.popular();
  const topRated = await movieAPI.topRated();
  const upcoming = await movieAPI.upcoming();
  const trendingToday = await movieAPI.trendingToday();
  const documentaries = await movieAPI.documentaries();

  const heroMovie =
    trending.results[Math.floor(Math.random() * trending.results.length)];
  const { user } = await getUserServer();

  if (!user) {
    redirect("/auth/signup");
  }
  return (
    <main>
      <Hero movie={heroMovie} />
      <div className="relative z-20 -mt-26 pr-0 pl-6 sm:-mt-32 sm:pl-8 md:pl-12 lg:-mt-40 xl:-mt-52 xl:pl-17 2xl:-mt-58">
        <HomePosterRow
          title="Top Movies in Your Country"
          movies={trending.results}
        />
        <div className="-mt-6">
          <MovieRow title="Trending Now" movies={trending.results} />
        </div>
        <MovieRow title="Popular" movies={popular.results} />
        <MovieRow title="Top Rated" movies={topRated.results} />
        <MovieRow title="Up Coming" movies={upcoming.results} />
        <MovieRow title="Trendy Today" movies={trendingToday.results} />
        <MovieRow title="Documentaries" movies={documentaries.results} />
      </div>
    </main>
  );
}
