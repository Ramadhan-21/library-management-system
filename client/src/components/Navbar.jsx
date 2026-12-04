import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  // Get the reading list from context to display the count
  const { state } = useReadingList();
  
  // Check if a user is logged in (we will check for the token we saved)
  const isLoggedIn = !!localStorage.getItem('token');

  return (
    <nav style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '15px 30px', 
      backgroundColor: '#333', 
      color: 'white',
      marginBottom: '20px'
    }}>
      <div>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1.2rem', fontWeight: 'bold' }}>
          Library App
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        {/* Reading List Count */}
        {/* <span>My List ({state.readingList.length})</span> */}
        <Link to="/space-booking" style={{ color: 'white', textDecoration: 'none' }}>Book a Space</Link>

        {/* Authentication Links */}
             {/* Show Admin Link only if logged in */}
        {isLoggedIn && (
          <Link to="/admin" style={{ color: 'gold', textDecoration: 'none', fontWeight: 'bold' }}>
            Admin Dashboard
          </Link>
        )}
       {/* Reading List Count */}
        <span>My List ({state.readingList.length})</span>
        {isLoggedIn ? (
          <button 
            onClick={() => {
              localStorage.removeItem('token');
              window.location.href = '/'; // Refresh to update UI
            }}
            style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
            <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;