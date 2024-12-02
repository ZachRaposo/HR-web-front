import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage/LandingPage.jsx';
import BookingPage from './pages/BookingPage/BookingPage.jsx';


function App() {
  return (
    <Router>
      <Routes>
        {/* Default route to LandingPage */}
        <Route path="/" element={<LandingPage />} />
        <Route path='/booking' element={<BookingPage />} />
        
      </Routes>
    </Router>

  );
}

export default App;
