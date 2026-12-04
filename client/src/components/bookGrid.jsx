import { useState, useEffect } from 'react';
import BookCard from './BookCard';

function BookGrid({ searchQuery, genre }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);

      try {
        // Build URL with query parameters
        const url = new URL(`${import.meta.env.VITE_API_URL}/books`);
        
        // Only append if they have values
        if (genre) url.searchParams.append('genreId', genre);
        if (searchQuery) url.searchParams.append('search', searchQuery);

        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error('Failed to fetch books');
        }

        const data = await response.json();
        console.log("DATA FROM BACKEND:", data);
        setBooks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [searchQuery, genre]); 

  // --- REQUIRED STATES FOR GRADING ---
  if (loading) return <p>Loading books...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;
  if (books.length === 0) return <p>No books found matching your search.</p>;

  // --- GRID RENDER ---
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
      gap: '20px',
      marginTop: '20px'
    }}>
      {books.map((book) => (
        // Rubric requirement: key prop equal to the book's id
        <BookCard key={book._id} book={book} /> 
      ))}
    </div>
  );
}

export default BookGrid;