import { useState } from 'react';

function SpaceBookingPage() {
  const [space, setSpace] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a full app, you would send this to your backend API here
    console.log("Booking Data:", { space, date, startTime, endTime });
    setMessage('Booking submitted successfully! (Check console for data)');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Book a Space</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {/* Space Dropdown */}
        <div>
          <label>Select Space: </label>
          <select value={space} onChange={(e) => setSpace(e.target.value)} required style={{ padding: '8px', width: '100%' }}>
            <option value="">-- Choose a space --</option>
            <option value="study-room-1">Study Room 1</option>
            <option value="study-room-2">Study Room 2</option>
            <option value="computer-lab">Computer Lab</option>
            <option value="meeting-room">Meeting Room</option>
          </select>
        </div>

        {/* Date Input */}
        <div>
          <label>Date: </label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required style={{ padding: '8px', width: '100%' }} />
        </div>

        {/* Start Time Input */}
        <div>
          <label>Start Time: </label>
          <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} required style={{ padding: '8px', width: '100%' }} />
        </div>

        {/* End Time Input */}
        <div>
          <label>End Time: </label>
          <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} required style={{ padding: '8px', width: '100%' }} />
        </div>

        <button type="submit" style={{ padding: '10px', backgroundColor: 'blue', color: 'white', cursor: 'pointer' }}>
          Submit Booking
        </button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;