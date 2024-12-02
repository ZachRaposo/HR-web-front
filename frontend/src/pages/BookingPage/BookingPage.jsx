// BookingPage.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import MeetingRequestForm from '../../components/MeetingRequestForm/MeetingREquestForm';
import './BookingPage.css'
import { useNavigate } from 'react-router-dom';
import Footer from '../../components/Footer/Footer';
import { useTranslation } from 'react-i18next';
import Navbar from '../../components/Navbar/Navbar';
import ColourChange from '../../components/colourChange/colourChange.jsx';

const BookingPage = () => {
  const query = new URLSearchParams(useLocation().search);
  const serviceType = query.get('service');
  const {t} = useTranslation();
  const theme = ColourChange();


  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate('/'); // Navigate to the home page
  };

  return (
    <div className="booking-page">
      <Navbar theme={theme} />
      <h1>{t('booking.booking')}: {serviceType[0].toUpperCase()}{serviceType.slice(1)} {t('booking.plan')}</h1>
      <button className="back-button-booking" onClick={handleBackClick}>
        ← {t('booking.backButton')}
      </button>
      <MeetingRequestForm />
      <Footer />
    </div>
  );
};

export default BookingPage;