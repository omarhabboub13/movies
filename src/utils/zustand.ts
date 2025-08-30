import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware"; // Import the persist middleware
import { Movie } from "../MovieCard"; // Assuming you have a Movie type defined

interface MovieStore {
  fav: Movie[]; // Array of favorite movies
  addtofav: (movie: Movie) => void; // Add movie to favorites
  removefromfav: (id: number) => void; // Remove movie from favorites by ID
  clearfav: () => void; // Clear all favorites
  isfavor: (id: number) => boolean; // Check if a movie is in favorites by ID
}

// Create the store with persistence using sessionStorage
const zusFav = create<MovieStore>()(
  persist(
    (set, get) => ({
      fav: [],
      addtofav: (movie) =>
        set((state) => ({
          fav: [...state.fav, movie],
        })),
      removefromfav: (id) =>
        set((state) => ({
          fav: state.fav.filter((movie) => movie.id !== id),
        })),
      clearfav: () =>
        set(() => ({
          fav: [],
        })),
      isfavor: (id) => get().fav.some((movie) => movie.id === id),
    }),
    {
      name: "favorite-movies", // Key name in sessionStorage
      storage: createJSONStorage(() => localStorage), // Use sessionStorage as the storage
    }
  )
);

export default zusFav.getState();
