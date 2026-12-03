import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function BookDetail() {
  const { id } = useParams(); // 1. Get the ID from the URL
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        // 2. Fetch the specific book using the ID
        const response = await fetch(`${import.meta.env.VITE_API_URL}/books/${id}`);
        
        if (!response.ok) {
          throw new Error('Book not found');
        }
        
        const data = await response.json();
        setBook(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]); // Re-run if the ID in the URL changes

  if (loading) return <p>Loading book details...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;
  if (!book) return <p>Book not found.</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '600px' }}>
      <Link to="/" style={{ textDecoration: 'none', color: 'blue' }}>
        &larr; Back to Catalog
      </Link>
      
      <h1 style={{ marginTop: '20px' }}>{book.title}</h1>
      <h3>By: {book.author}</h3>
      
      {/* Adjust these fields based on what your database actually returns */}
      <p><strong>Genre:</strong> {book.genre || 'N/A'}</p>
      <p><strong>Description:</strong></p>
      <p>{book.description || 'No description available for this book.'}</p>
    </div>
  );
}

export default BookDetail;