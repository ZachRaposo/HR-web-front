import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage/LandingPage.jsx';

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route to LandingPage */}
        <Route path="/" element={<LandingPage />} />

        
      </Routes>
    </Router>
  );
}

export default App;
