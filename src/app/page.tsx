"use client";

import { useEffect, useState } from "react";
import MovieSlider from "./components/MovieSlider";

// ✅ Define Movie type outside the component
interface Movie {
  id: number;
  title: string;
  poster_path: string | null; // not the same as above
}

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [mounted, setMounted] = useState(false);

  // Fix hydration mismatch
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US&page=1`,
          { cache: "no-store" }
        );
        const data = await res.json();
        setMovies(data.results || []);
      } catch (err) {
        console.error("Error fetching movies:", err);
      }
    }
    fetchMovies();
  }, []);

  if (!mounted) return null;

  return <MovieSlider movies={movies} />;
}
