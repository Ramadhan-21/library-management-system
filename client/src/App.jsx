import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/homePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';  
import RegisterPage from './pages/RegisterPage';
import Navbar from './components/Navbar'; 
import SpaceBookingPage from './pages/SpaceBookingPage'; 
import ProtectedRoute from './components/ProtectedRoute'; 
import AdminDashboard from './pages/AdminDashboard';    

// Import the provider we just created
import { ReadingListProvider } from './context/ReadingListContext';
// import { from } from 'node:stream/iter';


function App() {
  return (
     // Wrap everything inside the Provider
    <ReadingListProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetail />} />
         <Route path="/login" element={<LoginPage />} />       
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/space-booking" element={<ProtectedRoute><SpaceBookingPage /></ProtectedRoute>}/>
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </ReadingListProvider>
  );
}
export default App;