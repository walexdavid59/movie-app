// app/movie/[id]/page.tsx
import Image from "next/image";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

interface MoviePageProps {
  params: { id: string };
}

interface Genre {
  id: number;
  name: string;
}

interface Movie {
  title: string;
  poster_path: string | null;
  release_date: string;
  adult: boolean;
  runtime: number;
  vote_average: number;
  overview: string;
  original_title: string;
  status: string;
  original_language: string;
  budget: number;
  revenue: number;
  genres: Genre[];
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = params;

  if (!process.env.NEXT_PUBLIC_TMDB_API_KEY) {
    throw new Error("Missing TMDB API key in environment variables");
  }

  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch movie data");
  }

  const movie: Movie = await res.json();

  return (
    <main className="flex flex-col items-center py-12 min-h-screen text-gray-100 bg-gray-950">
      <div className="px-6 w-full max-w-6xl">
        {/* Header */}
        <h1 className="mb-8 text-3xl font-bold text-teal-400">
          Single Softcode Movie API
        </h1>

        {/* Movie Card */}
        <div className="overflow-hidden flex flex-col bg-gray-900 rounded-2xl shadow-lg md:flex-row">
          {/* Poster */}
          <div className="md:w-1/3">
            <Image
              src={
                movie.poster_path
                  ? `${IMAGE_BASE_URL}${movie.poster_path}`
                  : "/no-image.png"
              }
              alt={movie.title || "Movie Poster"}
              width={500}
              height={750}
              className="object-cover w-full h-full"
              priority
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between p-6 md:w-2/3">
            {/* Top Info */}
            <div>
              <h2 className="mb-2 text-4xl font-extrabold text-white">
                {movie.title || "Untitled Movie"}
              </h2>
              <p className="text-sm text-gray-400">
                <span className="px-2 py-0.5 mr-2 text-xs border-gray-400 border rounded">
                  {movie.adult ? "R" : "PG-13"}
                </span>
                {movie.release_date || "Unknown Date"} •{" "}
                {movie.genres?.map((g: Genre) => g.name).join(", ") || "No Genres"} •{" "}
                {movie.runtime
                  ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
                  : "N/A"}
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mt-6">
              <div className="flex items-center justify-center w-12 h-12 text-xl font-bold rounded-full border-4 border-green-500">
                {movie.vote_average ? `${Math.round(movie.vote_average * 10)}%` : "NR"}
              </div>
              <span className="text-gray-400">User Score</span>
            </div>

            {/* Overview */}
            <div className="mt-8">
              <h3 className="mb-2 text-xl font-semibold text-white">Overview</h3>
              <p className="text-gray-300">
                {movie.overview || "No overview available."}
              </p>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-2 gap-4 mt-8 text-sm sm:grid-cols-3">
              <div>
                <p className="font-semibold text-white">Original Title</p>
                <p className="text-gray-400">{movie.original_title || "N/A"}</p>
              </div>
              <div>
                <p className="font-semibold text-white">Status</p>
                <p className="text-gray-400">{movie.status || "N/A"}</p>
              </div>
              <div>
                <p className="font-semibold text-white">Language</p>
                <p className="text-gray-400">
                  {movie.original_language
                    ? movie.original_language.toUpperCase()
                    : "N/A"}
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Budget</p>
                <p className="text-gray-400">
                  {movie.budget ? `$${movie.budget.toLocaleString()}` : "Unknown"}
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Revenue</p>
                <p className="text-gray-400">
                  {movie.revenue ? `$${movie.revenue.toLocaleString()}` : "Unknown"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
