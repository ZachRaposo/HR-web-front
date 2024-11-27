// BookingPage.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';

const BookingPage = () => {
  const query = new URLSearchParams(useLocation().search);
  const serviceType = query.get('service');

  return (
    <div className="booking-page">
      <h1>Booking: {serviceType} Plan</h1>
      {/* Embed the Google Calendar booking component here */}
    </div>
  );
};

export default BookingPage;