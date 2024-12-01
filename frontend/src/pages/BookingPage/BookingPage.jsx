// BookingPage.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import MeetingRequestForm from '../../components/MeetingRequestForm/MeetingREquestForm';
import './BookingPage.css'
import { useNavigate } from 'react-router-dom';

const BookingPage = () => {
  const query = new URLSearchParams(useLocation().search);
  const serviceType = query.get('service');

  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate('/'); // Navigate to the home page
  };

  return (
    <div className="booking-page">
      <button className="back-button-booking" onClick={handleBackClick}>
        ← Back to Home
      </button>
      <h1>Booking: {serviceType} Plan</h1>
      {/* Embed the Google Calendar booking component here */}
      <MeetingRequestForm />
    </div>
  );
};

export default BookingPage;