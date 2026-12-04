import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { dispatch } = useReadingList(); 

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        
        // NO CONTROLLER HERE. Just a simple fetch.
        const response = await fetch(`${import.meta.env.VITE_API_URL}/books/${id}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setBook(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) return <h2>Loading book details...</h2>;
  if (error) return <h2 style={{ color: 'red' }}>Error: {error}</h2>;
  if (!book) return <h2>Book not found.</h2>;

  return (
    <div style={{ padding: '20px', maxWidth: '600px' }}>
      <Link to="/">&larr; Back to Catalog</Link>
      
      <h1>{book.title}</h1>
      
      <button 
        onClick={() => {
            dispatch({ type: 'ADD_BOOK', payload: book });
            alert('Book added to reading list!');
        }}
        style={{ padding: '10px', backgroundColor: 'green', color: 'white', margin: '10px 0', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
      >
        Add to Reading List
      </button>
      
       <h3>By: {typeof book.author === 'object' ? book.author.name : book.author}</h3>
       <p><strong>Genre:</strong> {typeof book.genre === 'object' ? book.genre.name : (book.genre || 'N/A')}</p>
    </div>
  );
}

export default BookDetail;