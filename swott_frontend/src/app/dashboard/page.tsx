"use client";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import FavoriteMovieForm from "@/components/FavoriteMovieForm";
import MovieFact from "@/components/MovieFact";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [favoriteMovie, setFavoriteMovie] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  // Additional check for when session becomes null
  useEffect(() => {
    if (status !== "loading" && !session) {
      router.push("/");
    }
  }, [session, status, router]);

  // Verify if user has completed onboarding
  useEffect(() => {
    if (session?.user) {
              // Cross-check session and database for onboarding status
      const checkOnboardingStatus = async () => {
        try {
          const response = await fetch('/api/user/favorites');
          if (response.ok) {
            const data = await response.json();
            const hasFavorites = data.favorites && data.favorites.length > 0;
            setIsOnboarded(hasFavorites);
            
            if (hasFavorites) {
              setFavoriteMovie(data.favorites[0].title);
            }
          } else {
            // Use session data as backup
            setIsOnboarded(session.user.isOnboarded || false);
          }
        } catch (error) {
          console.error('Error checking onboarding status:', error);
          // Fall back to session data
          setIsOnboarded(session.user.isOnboarded || false);
        } finally {
          setIsLoading(false);
        }
      };
      
      checkOnboardingStatus();
    }
  }, [session]);



  const handleMovieSubmit = async (movie: string) => {
    try {
      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ favoriteMovie: movie }),
      });

      if (response.ok) {
        const data = await response.json();
        setFavoriteMovie(movie);
        setIsOnboarded(true);
        // State will update via useEffect
      } else {
        console.error('Failed to complete onboarding');
      }
    } catch (error) {
      console.error('Error during onboarding:', error);
    }
  };

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen bg-white text-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  // First-time users see the onboarding form
  if (!isOnboarded) {
    return (
      <div className="min-h-screen bg-white text-black flex flex-col">
        {/* User header with profile */}
        <header className="border-b border-gray-200 bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <Image
                  src="/scowtt-logo.png"
                  alt="Swott Logo"
                  width={120}
                  height={32}
                  className="h-8 w-auto"
                  priority
                />
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  {session.user?.image && (
                    <Image
                      src={session.user.image}
                      alt="Profile"
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                  )}
                  <span className="text-sm font-medium">{session.user?.name}</span>
                </div>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-sm text-gray-600 hover:text-gray-800 px-3 py-1 rounded border border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Onboarding form */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
          <FavoriteMovieForm 
            onSubmit={handleMovieSubmit}
            isVisible={!isOnboarded}
          />
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-gray-500 text-sm">
              <p>&copy; 2024 Swott. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // Returning users see the full dashboard
  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
              {/* User header with profile */}
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Image
                src="/scowtt-logo.png"
                alt="Swott Logo"
                width={120}
                height={32}
                className="h-8 w-auto"
                priority
              />
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                {session.user?.image && (
                  <Image
                    src={session.user.image}
                    alt="Profile"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                )}
                <span className="text-sm font-medium">{session.user?.name}</span>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="text-sm text-gray-600 hover:text-gray-800 px-3 py-1 rounded border border-gray-300 hover:bg-gray-50 transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main dashboard content */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          {/* User welcome */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome back, {session.user?.name}! 🎉
            </h1>
            <p className="text-xl text-gray-600">
              You have successfully signed in with Google
            </p>
          </div>

          {/* Profile details */}
          <div className="bg-white border-2 border-gray-200 rounded-xl shadow-lg p-8 max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Your Profile Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-center">
                <h3 className="font-medium text-gray-700 mb-4">Profile Photo</h3>
                {session.user?.image && (
                  <Image
                    src={session.user.image}
                    alt="Profile"
                    width={120}
                    height={120}
                    className="rounded-full mx-auto border-4 border-gray-200 shadow-lg"
                  />
                )}
              </div>
              <div className="space-y-4">
                <div>
                  <span className="font-medium text-gray-700">Name:</span>
                  <p className="text-lg text-gray-900 mt-1 font-semibold">{session.user?.name}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <p className="text-lg text-gray-900 mt-1 font-semibold">{session.user?.email}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Sign-in Method:</span>
                  <p className="text-lg text-gray-900 mt-1 font-semibold">Google</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Favorite Movie:</span>
                  <p className="text-lg text-gray-900 mt-1 font-semibold text-blue-600">🎬 {favoriteMovie}</p>
                </div>
              </div>
            </div>
          </div>

          {/* AI-generated movie fact */}
          <MovieFact movieTitle={favoriteMovie} />




        </div>
      </main>

      <footer className="border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p>&copy; 2024 Swott. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
