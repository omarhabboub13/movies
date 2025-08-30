import React, { useState } from "react";
import zus from "./utils/zustand";
export interface Movie {
  backdrop_path: string;
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

const MovieCard: React.FC<{ movie: Movie }> = ({ movie }) => {
  // State to toggle the "like" status
  const [liked, setLiked] = useState(zus.isfavor(movie.id));

  // Toggle the liked state when clicking the heart
  const toggleLike = () => {
   !zus.isfavor(movie.id) ? zus.addtofav(movie) : zus.removefromfav(movie.id);
   setLiked(!liked);
  };
  // console.log(zus.fav);
  return (
    <div className="border rounded-2xl shadow-xl p-6 w-80 bg-white dark:bg-gray-800">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-96 object-cover rounded-lg"
      />
      <h2 className="text-xl font-bold mt-4 text-gray-900 dark:text-white">
        {movie.title}
      </h2>
      <p className="text-gray-500 text-sm mt-1">{movie.release_date}</p>
      <p className="text-gray-700 dark:text-gray-300 mt-3 text-sm">
        {movie.overview}
      </p>
      <p className="text-yellow-500 font-semibold mt-3">
        ⭐️ {movie.vote_average}/10
      </p>

      {/* Heart icon for liking the movie */}
      <div
        onClick={toggleLike} // Toggle like on click
        className="flex items-center mt-4 cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill={liked ? "red" : "none"} // Change fill color based on "liked" state
          stroke={liked ? "none" : "currentColor"} // Stroke if not liked
          className="w-6 h-6 mr-2"
          viewBox="0 0 24 24"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
        <span
          className={`text-gray-700 dark:text-gray-300 ${
            liked ? "text-red-500" : ""
          }`}
        >
          {liked ? "Liked" : "Like"}
        </span>
      </div>
    </div>
  );
};

export default MovieCard;
