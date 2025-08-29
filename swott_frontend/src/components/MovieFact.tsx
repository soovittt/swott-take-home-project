"use client";
import { useState, useEffect } from 'react';

interface MovieFactProps {
  movieTitle: string;
}

export default function MovieFact({ movieTitle }: MovieFactProps) {
  const [fact, setFact] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');

  const fetchMovieFact = async () => {
    try {
      setIsLoading(true);
      setError('');
      setFact('');
      
      const response = await fetch('/api/movie-fact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ movieTitle }),
      });

      if (response.ok) {
        // Process streaming response
        const reader = response.body?.getReader();
        if (!reader) {
          throw new Error('No response body');
        }

        const decoder = new TextDecoder();
        let streamedFact = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          streamedFact += chunk;
          setFact(streamedFact);
        }
      } else {
        const errorData = await response.json();
        setFact(errorData.fallbackFact || 'This movie has an interesting story behind it!');
      }
    } catch (error) {
      console.error('Error fetching movie fact:', error);
      setFact('This movie has captivated audiences with its unique storytelling!');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (movieTitle) {
      fetchMovieFact();
    }
  }, [movieTitle]);

  if (!movieTitle) return null;

  return (
    <div className="bg-gray-50 border-2 border-gray-200 rounded-xl shadow-lg p-6 max-w-2xl mx-auto mb-8">
      <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
        🎭 Interesting Fact About "{movieTitle}"
      </h3>
      
      {isLoading ? (
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600 mx-auto mb-3"></div>
          <p className="text-gray-700">Generating an interesting fact...</p>
        </div>
      ) : (
        <div className="text-center">
          <p className="text-gray-700 leading-relaxed text-lg mb-4 min-h-[3rem]">
            {fact}
            {isLoading && <span className="animate-pulse">▋</span>}
          </p>
        </div>
      )}
    </div>
  );
}
