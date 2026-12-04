import { Link } from 'react-router-dom';

function BookCard({ book }) {
  console.log("THE BOOK OBJECT:", book);
  return ( 

    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
      {/* Assuming your backend returns title, author, and coverImage. Adjust these if your JSON is different */}
      <h3>{book.title}</h3>
      <p>By: {book.author}</p>
      
      {/* Link to the dynamic route */}
      <Link to={`/books/1`} style={{ color: 'blue' }}>
        View Details
      </Link>
    </div>
  );
}

export default BookCard;