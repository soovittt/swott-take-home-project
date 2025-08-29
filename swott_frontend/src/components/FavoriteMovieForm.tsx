"use client";
import { useState } from "react";

interface FavoriteMovieFormProps {
  onSubmit: (movie: string) => void;
  isVisible: boolean;
}

export default function FavoriteMovieForm({ onSubmit, isVisible }: FavoriteMovieFormProps) {
  const [movie, setMovie] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (movie.trim()) {
      // Submit and let dashboard handle the flow
      await onSubmit(movie);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-blue-900 mb-4">
          🎬 Welcome to Swott!
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          To personalize your experience, please tell us about your favorite movie
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="movie" className="block text-lg font-medium text-gray-700 mb-3">
              What's your all-time favorite movie?
            </label>
            <input
              type="text"
              id="movie"
              value={movie}
              onChange={(e) => setMovie(e.target.value)}
              placeholder="e.g., The Godfather, Inception, Titanic..."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            🚀 Continue to Dashboard
          </button>
        </form>
        
        <p className="text-sm text-gray-500 mt-4">
          We'll use this to personalize your experience and show you interesting facts!
        </p>
      </div>
    </div>
  );
}
