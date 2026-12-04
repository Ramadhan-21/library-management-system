import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate(); // Used to redirect after login

    const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // 1. Save the token
      const token = data.access_token;
      localStorage.setItem('token', token); 
      
      // 2. STRETCH TASK: Check for guest reading list
      const guestList = JSON.parse(localStorage.getItem('readingList')) || [];
      
      if (guestList.length > 0) {
        console.log("Found guest books to sync:", guestList);
        
        // Send them to the backend
        // Note: Replace this URL with your actual backend route if you have one
        try {
           await fetch(`${import.meta.env.VITE_API_URL}/users/sync-reading-list`, {
             method: 'POST',
             headers: { 
               'Content-Type': 'application/json',
               'Authorization': `Bearer ${token}` // Pass the JWT so the backend knows who this is
             },
             body: JSON.stringify({ books: guestList })
           });
           
           // Clear the guest list from localStorage after successful sync
           localStorage.removeItem('readingList'); 
           console.log("Guest list synced and cleared!");
           
        } catch (syncError) {
           console.error("Failed to sync guest list:", syncError);
           // We don't stop the login process if this fails
        }
      }
      
      // 3. Redirect to home page
      navigate('/'); 

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={{ padding: '8px' }}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          style={{ padding: '8px' }}
        />
        <button type="submit" disabled={loading} style={{ padding: '10px', backgroundColor: 'blue', color: 'white' }}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      
      <p>Don't have an account? <Link to="/register">Register here</Link></p>
    </div>
  );
}

export default LoginPage;