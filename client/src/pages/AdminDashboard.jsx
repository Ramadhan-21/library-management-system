import { useState, useEffect } from 'react';

function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState(null);

  // Fetch all borrow requests on load
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${import.meta.env.VITE_API_URL}/borrow-requests`, {
          headers: {
            'Authorization': `Bearer ${token}` // Pass the JWT
          }
        });
        
        if (!response.ok) throw new Error('Failed to fetch requests. Are you an admin?');
        
        const data = await response.json();
        setRequests(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchRequests();
  }, []);

  // Function to approve or return a book
  const handleStatusChange = async (id, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/borrow-requests/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) throw new Error('Failed to update status');

      const updatedRequest = await response.json();
      
      // Update the UI to reflect the new status without refreshing
      setRequests(requests.map(req => req.id === id ? updatedRequest : req));
      
      if (newStatus === 'RETURNED' && updatedRequest.fineAmount > 0) {
        alert(`Book returned late! Fine calculated: $${updatedRequest.fineAmount}`);
      }
      
    } catch (err) {
      alert(err.message);
    }
  };

  if (error) return <h2 style={{ color: 'red' }}>{error}</h2>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Librarian Dashboard</h2>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0', textAlign: 'left' }}>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Book</th>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>User</th>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Status</th>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Fine</th>
            <th style={{ padding: '10px', border: '1px solid #ccc' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((req) => (
            <tr key={req.id}>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>{req.book.title}</td>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>{req.user.email}</td>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>{req.status}</td>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>${req.fineAmount}</td>
              <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                {req.status === 'PENDING' && (
                  <button onClick={() => handleStatusChange(req.id, 'APPROVED')} style={{ marginRight: '5px' }}>Approve</button>
                )}
                {req.status === 'APPROVED' && (
                  <button onClick={() => handleStatusChange(req.id, 'RETURNED')}>Mark Returned</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;