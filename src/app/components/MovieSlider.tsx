"use client";

import { useKeenSlider } from "keen-slider/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
}

interface MovieSliderProps {
  movies: Movie[];
}

export default function MovieSlider({ movies }: MovieSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    slides: { perView: 5, spacing: 15 },
    breakpoints: {
      "(max-width: 1024px)": { slides: { perView: 3, spacing: 10 } },
      "(max-width: 640px)": { slides: { perView: 2, spacing: 8 } },
    },
    created(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
  });

  // Guard: don’t render slider until movies are loaded
  if (!movies || movies.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400">
        No movies available
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen text-white bg-black">
      {/* Top bar */}
      <div className="flex justify-between items-center px-6 py-3 bg-gradient-to-b from-gray-900 to-transparent">
        <p className="text-sm">影片分类 &gt; 热门电影</p>
        <div className="flex space-x-2">
          <div className="w-6 h-6 bg-gray-600 rounded-sm" />
          <div className="w-6 h-6 bg-gray-600 rounded-sm" />
        </div>
      </div>

      {/* Slider */}
      <div ref={sliderRef} className="flex-1 items-center keen-slider">
        {movies.map((movie, idx) => {
          const poster = movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "/img/placeholder.jpg";

          return (
            <Link
              key={movie.id}
              href={`/movies/${movie.id}`}
              className={`keen-slider__slide flex flex-col items-center transition-transform duration-300 ${
                idx === currentSlide ? "scale-110" : "scale-90 opacity-70"
              }`}
            >
              <div className="relative w-[160px] h-[240px] md:w-[200px] h-[300px]">
                <Image
                  src={poster}
                  alt={movie.title}
                  fill
                  sizes="200px"
                  className="object-cover rounded"
                />
              </div>
              <p className="mt-2 text-center text-sm">{movie.title}</p>
            </Link>
          );
        })}
      </div>

      {/* Footer controls */}
      <div className="flex justify-end items-center px-6 py-4 space-x-4">
        <button
          disabled={!instanceRef.current}
          onClick={() => instanceRef.current?.prev()}
          className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          &lt;
        </button>
        <span className="text-sm">
          {currentSlide + 1}/{movies.length}
        </span>
        <button
          disabled={!instanceRef.current}
          onClick={() => instanceRef.current?.next()}
          className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          &gt;
        </button>
      </div>
    </div>
  );
}
