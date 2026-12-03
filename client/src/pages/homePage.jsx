import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';

function HomePage() {
  // Shared state
  const [searchQuery, setSearchQuery] = useState('');
  const [genre, setGenre] = useState('');

  return (
    <div style={{ padding: '20px' }}>
      <h1>Library Catalog</h1>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <SearchBar onSearch={setSearchQuery} />
        
        {/* Genre Filter */}
        <select 
          value={genre} 
          onChange={(e) => setGenre(e.target.value)}
          style={{ padding: '10px', fontSize: '16px' }}
        >
          <option value="">All Genres</option>
          {/* Hardcode a few genres for now based on what your backend might have */}
          <option value="fiction">Fiction</option>
          <option value="non-fiction">Non-Fiction</option>
          <option value="science">Science</option>
          <option value="history">History</option>
        </select>
      </div>

      {/* Pass the state down to the Grid */}
      <BookGrid searchQuery={searchQuery} genre={genre} />
    </div>
  );
}

export default HomePage;