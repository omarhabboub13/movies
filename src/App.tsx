import { useState, useEffect } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Play,
  Star,
  Calendar,
  Users,
  X,
  Clock,
  DollarSign,
  Globe,
  Award,
  Zap,
} from "lucide-react";

interface Movie {
  id: number;
  title: string;
  poster_path?: string;
  backdrop_path?: string;
  release_date: string;
  vote_average: number;
  vote_count?: number;
  overview: string;
  popularity: number;
  genre_ids?: number[];
  adult?: boolean;
  original_language?: string;
  original_title?: string;
  runtime?: number;
  budget?: number;
  revenue?: number;
  genres?: { id: number; name: string }[];
  production_companies?: { id: number; name: string; logo_path?: string }[];
  production_countries?: { iso_3166_1: string; name: string }[];
  spoken_languages?: { iso_639_1: string; name: string }[];
  status?: string;
  tagline?: string;
}

const MovieCard = ({
  movie,
  onMovieClick,
}: {
  movie: Movie;
  onMovieClick: (movie: Movie) => void;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative w-72 h-96 perspective-1000 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onMovieClick(movie)}
    >
      {/* Glowing border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-2xl blur-sm opacity-0 group-hover:opacity-75 transition-all duration-500 animate-pulse"></div>

      {/* Main card */}
      <div
        className={`relative w-full h-full bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-700/50 overflow-hidden transform-gpu transition-all duration-700 ${
          isHovered ? "scale-105 rotate-y-12" : ""
        }`}
      >
        {/* Holographic overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        {/* Movie poster */}
        <div className="relative h-64 overflow-hidden">
          {movie.poster_path ? (
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <Play className="w-16 h-16 text-gray-600" />
            </div>
          )}

          {/* Floating play button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 border border-white/30 transform scale-0 group-hover:scale-100 transition-transform duration-300 hover:bg-white/30">
              <Play className="w-8 h-8 text-white fill-white" />
            </div>
          </div>

          {/* Rating badge */}
          <div className="absolute top-4 right-4 bg-yellow-500/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <Star className="w-4 h-4 fill-yellow-300" />
            <span className="text-sm font-bold text-gray-900">
              {movie.vote_average.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-3">
          <h3 className="text-xl font-bold text-white truncate group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-500">
            {movie.title}
          </h3>

          <div className="flex items-center justify-between text-gray-400">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">
                {new Date(movie.release_date).getFullYear()}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span className="text-sm">{Math.round(movie.popularity)}</span>
            </div>
          </div>

          <p className="text-gray-300 text-sm line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            {movie.overview}
          </p>
        </div>

        {/* Animated particles */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-purple-400 rounded-full animate-ping"></div>
          <div
            className="absolute top-3/4 right-1/3 w-1 h-1 bg-cyan-400 rounded-full animate-ping"
            style={{ animationDelay: "0.5s" }}
          ></div>
          <div
            className="absolute top-1/2 right-1/4 w-1 h-1 bg-pink-400 rounded-full animate-ping"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>
      </div>
    </div>
  );
};

const MovieModal = ({
  movie,
  isOpen,
  onClose,
}: {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [movieDetails, setMovieDetails] = useState<Movie | null>(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);

  useEffect(() => {
    if (movie && isOpen) {
      const fetchMovieDetails = async () => {
        setIsLoadingDetails(true);
        try {
          const response = await fetch(
            `https://api.themoviedb.org/3/movie/${movie.id}?api_key=1abb3e68d878be1155d781ce812f80a8&language=en-US`
          );
          const details = await response.json();
          setMovieDetails(details);
        } catch (error) {
          console.error("Error fetching movie details:", error);
          setMovieDetails(movie);
        } finally {
          setIsLoadingDetails(false);
        }
      };
      fetchMovieDetails();
    }
  }, [movie, isOpen]);

  if (!isOpen || !movie) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatRuntime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const details = movieDetails || movie;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative w-full max-w-6xl max-h-[90vh] bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute -bottom-1/2 -left-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 bg-gray-900/80 hover:bg-red-500/20 border border-gray-700 hover:border-red-500 rounded-full p-3 transition-all duration-300 group"
        >
          <X className="w-6 h-6 text-gray-400 group-hover:text-red-400" />
        </button>

        <div className="relative overflow-y-auto max-h-[90vh]">
          {isLoadingDetails ? (
            <div className="flex justify-center items-center py-20">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-gray-700 border-t-purple-500 rounded-full animate-spin"></div>
                <div
                  className="absolute inset-0 w-16 h-16 border-4 border-transparent border-r-cyan-500 rounded-full animate-spin"
                  style={{
                    animationDirection: "reverse",
                    animationDuration: "1.5s",
                  }}
                ></div>
              </div>
            </div>
          ) : (
            <>
              {/* Hero Section */}
              <div className="relative h-96 overflow-hidden">
                {details.backdrop_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/original${details.backdrop_path}`}
                    alt={details.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 via-purple-900/30 to-cyan-900/30"></div>
                )}

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>

                {/* Hero content */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-end space-x-8">
                    {/* Poster */}
                    <div className="flex-shrink-0 w-48 h-72 rounded-2xl overflow-hidden border-4 border-white/20 shadow-2xl">
                      {details.poster_path ? (
                        <img
                          src={`https://image.tmdb.org/t/p/w500${details.poster_path}`}
                          alt={details.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                          <Play className="w-16 h-16 text-gray-600" />
                        </div>
                      )}
                    </div>

                    {/* Title and basic info */}
                    <div className="flex-1 space-y-4">
                      <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
                        {details.title}
                      </h1>

                      {details.tagline && (
                        <p className="text-xl text-purple-300 italic">
                          "{details.tagline}"
                        </p>
                      )}

                      <div className="flex items-center space-x-6 text-lg">
                        <div className="flex items-center space-x-2 bg-yellow-500/90 backdrop-blur-sm rounded-full px-4 py-2">
                          <Star className="w-5 h-5 fill-yellow-300" />
                          <span className="font-bold text-gray-900">
                            {details.vote_average.toFixed(1)}
                          </span>
                          {details.vote_count && (
                            <span className="text-gray-800 text-sm">
                              ({details.vote_count.toLocaleString()} votes)
                            </span>
                          )}
                        </div>

                        <div className="flex items-center space-x-2 text-gray-300">
                          <Calendar className="w-5 h-5" />
                          <span>
                            {new Date(details.release_date).getFullYear()}
                          </span>
                        </div>

                        {details.runtime && (
                          <div className="flex items-center space-x-2 text-gray-300">
                            <Clock className="w-5 h-5" />
                            <span>{formatRuntime(details.runtime)}</span>
                          </div>
                        )}

                        {details.adult && (
                          <div className="bg-red-500/90 text-white px-3 py-1 rounded-full text-sm font-bold">
                            18+
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8 space-y-8">
                {/* Overview */}
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-white flex items-center space-x-3">
                    <Zap className="w-6 h-6 text-purple-400" />
                    <span>Overview</span>
                  </h2>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {details.overview}
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {details.budget && details.budget > 0 && (
                    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300">
                      <div className="flex items-center space-x-3 mb-3">
                        <DollarSign className="w-6 h-6 text-green-400" />
                        <h3 className="text-lg font-semibold text-white">
                          Budget
                        </h3>
                      </div>
                      <p className="text-2xl font-bold text-green-400">
                        {formatCurrency(details.budget)}
                      </p>
                    </div>
                  )}

                  {details.revenue && details.revenue > 0 && (
                    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300">
                      <div className="flex items-center space-x-3 mb-3">
                        <Award className="w-6 h-6 text-blue-400" />
                        <h3 className="text-lg font-semibold text-white">
                          Revenue
                        </h3>
                      </div>
                      <p className="text-2xl font-bold text-blue-400">
                        {formatCurrency(details.revenue)}
                      </p>
                    </div>
                  )}

                  <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300">
                    <div className="flex items-center space-x-3 mb-3">
                      <Users className="w-6 h-6 text-purple-400" />
                      <h3 className="text-lg font-semibold text-white">
                        Popularity
                      </h3>
                    </div>
                    <p className="text-2xl font-bold text-purple-400">
                      {Math.round(details.popularity)}
                    </p>
                  </div>

                  {details.status && (
                    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300">
                      <div className="flex items-center space-x-3 mb-3">
                        <Globe className="w-6 h-6 text-cyan-400" />
                        <h3 className="text-lg font-semibold text-white">
                          Status
                        </h3>
                      </div>
                      <p className="text-2xl font-bold text-cyan-400">
                        {details.status}
                      </p>
                    </div>
                  )}
                </div>

                {/* Genres */}
                {details.genres && details.genres.length > 0 && (
                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">Genres</h2>
                    <div className="flex flex-wrap gap-3">
                      {details.genres.map((genre) => (
                        <span
                          key={genre.id}
                          className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 rounded-full px-6 py-2 text-white font-medium hover:from-purple-500/30 hover:to-cyan-500/30 transition-all duration-300"
                        >
                          {genre.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Production Companies */}
                {details.production_companies &&
                  details.production_companies.length > 0 && (
                    <div className="space-y-4">
                      <h2 className="text-2xl font-bold text-white">
                        Production Companies
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {details.production_companies.map((company) => (
                          <div
                            key={company.id}
                            className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-4 hover:border-gray-600/50 transition-all duration-300"
                          >
                            <div className="flex items-center space-x-3">
                              {company.logo_path ? (
                                <img
                                  src={`https://image.tmdb.org/t/p/w200${company.logo_path}`}
                                  alt={company.name}
                                  className="w-12 h-12 object-contain bg-white rounded-lg p-1"
                                />
                              ) : (
                                <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                                  <Globe className="w-6 h-6 text-gray-400" />
                                </div>
                              )}
                              <span className="text-gray-300 font-medium">
                                {company.name}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Languages and Countries */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {details.spoken_languages &&
                    details.spoken_languages.length > 0 && (
                      <div className="space-y-4">
                        <h2 className="text-xl font-bold text-white">
                          Languages
                        </h2>
                        <div className="space-y-2">
                          {details.spoken_languages.map((lang) => (
                            <span
                              key={lang.iso_639_1}
                              className="inline-block bg-gray-800/50 border border-gray-700/50 rounded-lg px-4 py-2 text-gray-300 mr-2 mb-2"
                            >
                              {lang.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                  {details.production_countries &&
                    details.production_countries.length > 0 && (
                      <div className="space-y-4">
                        <h2 className="text-xl font-bold text-white">
                          Countries
                        </h2>
                        <div className="space-y-2">
                          {details.production_countries.map((country) => (
                            <span
                              key={country.iso_3166_1}
                              className="inline-block bg-gray-800/50 border border-gray-700/50 rounded-lg px-4 py-2 text-gray-300 mr-2 mb-2"
                            >
                              {country.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

function App() {
  const [pageid, setpageid] = useState(1);
  const [search, setSearch] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [movie, setMovie] = useState<{ results: Movie[] } | null>(null);
  const [isload, setIsLoad] = useState(false);

  useEffect(() => {
    const fetchMovies = async () => {
      setIsLoad(true);
      try {
        const url =
          search.length > 0
            ? `https://api.themoviedb.org/3/search/movie?api_key=1abb3e68d878be1155d781ce812f80a8&language=en-US&query=${search}`
            : `https://api.themoviedb.org/3/movie/popular?api_key=1abb3e68d878be1155d781ce812f80a8&language=en-US&page=${pageid}`;

        const response = await fetch(url);
        const data = await response.json();
        setMovie(data);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setIsLoad(false);
      }
    };

    fetchMovies();
  }, [search, pageid]);

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  const handlePrevious = () => {
    if (pageid > 1) setpageid((prev) => prev - 1);
  };

  const handleNext = () => {
    setpageid((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute top-3/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Futuristic Navigation */}
        <nav className="w-full py-8 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Play className="w-6 h-6 text-white fill-white" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  NEXUS CINEMA
                </h1>
              </div>

              {/* Search */}
              <div className="relative">
                <div
                  className={`flex items-center bg-gray-900/50 backdrop-blur-md border ${
                    isSearchFocused
                      ? "border-purple-500 shadow-lg shadow-purple-500/25"
                      : "border-gray-700"
                  } rounded-full px-6 py-3 transition-all duration-300 ${
                    isSearchFocused ? "w-96" : "w-80"
                  }`}
                >
                  <Search
                    className={`w-5 h-5 mr-3 transition-colors duration-300 ${
                      isSearchFocused ? "text-purple-400" : "text-gray-400"
                    }`}
                  />
                  <input
                    type="text"
                    placeholder="Search the multiverse of movies..."
                    className="bg-transparent text-white placeholder-gray-400 outline-none flex-1 text-lg"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                  />
                </div>

                {/* Search glow effect */}
                {isSearchFocused && (
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full blur-xl animate-pulse"></div>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Loading Animation */}
        {isload && (
          <div className="flex justify-center items-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-gray-700 border-t-purple-500 rounded-full animate-spin"></div>
              <div
                className="absolute inset-0 w-16 h-16 border-4 border-transparent border-r-cyan-500 rounded-full animate-spin"
                style={{
                  animationDirection: "reverse",
                  animationDuration: "1.5s",
                }}
              ></div>
            </div>
          </div>
        )}

        {/* Movie Grid */}
        {!isload && (
          <div className="max-w-7xl mx-auto px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
              {movie?.results.map((Mo) => (
                <MovieCard
                  key={Mo.id}
                  movie={Mo}
                  onMovieClick={handleMovieClick}
                />
              ))}
            </div>
          </div>
        )}

        {/* Futuristic Pagination */}
        {!search && (
          <div className="flex justify-center items-center py-12 space-x-6">
            <button
              onClick={handlePrevious}
              disabled={pageid === 1}
              className="group relative bg-gray-900/50 backdrop-blur-md border border-gray-700 rounded-full p-4 hover:border-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25"
            >
              <ChevronLeft className="w-6 h-6 text-white group-hover:text-purple-400 transition-colors duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 to-purple-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>

            <div className="bg-gray-900/50 backdrop-blur-md border border-gray-700 rounded-full px-8 py-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {pageid}
              </span>
            </div>

            <button
              onClick={handleNext}
              className="group relative bg-gray-900/50 backdrop-blur-md border border-gray-700 rounded-full p-4 hover:border-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25"
            >
              <ChevronRight className="w-6 h-6 text-white group-hover:text-cyan-400 transition-colors duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-cyan-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        )}
      </div>

      {/* Movie Details Modal */}
      <MovieModal
        movie={selectedMovie}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
