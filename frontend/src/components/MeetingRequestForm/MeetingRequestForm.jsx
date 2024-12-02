import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './MeetingRequestForm.css';
import { useTranslation } from 'react-i18next';

const MeetingRequestForm = () => {
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const {t} = useTranslation();

  const handleSubmit = (e) => {
    e.preventDefault();

    const templateParams = {
      user_email: email,
      meeting_description: description,
      meeting_date: selectedDate.toString(),
    };

    fetch('http://localhost:3000/send-meeting-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email,                 // User's email from form input
        description: description,     // Meeting description
        date: selectedDate.toString(),// Selected date from calendar input
      }),
    })
      .then((response) => response.text())  // Convert response to text
      .then((data) => alert(data))          // Alert success message
      .catch(() => alert('Error sending request')); // Handle errors

    setEmail('');
    setDescription('');
    setSelectedDate(new Date());
  };

  return (
    <div className="meeting-request-form">
      <h2>{t('booking.title')}</h2>
      <form onSubmit={handleSubmit} className="meeting-form">
        <div className="form-left">
          <label htmlFor="email">{t('booking.email')}</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder={t('booking.emailPlaceholder')}
          />
          <label htmlFor="description">{t('booking.meetingDescription')}</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            placeholder={t('booking.descriptionPlaceholder')}
          />
        </div>

        <div className="form-right">
          <label htmlFor="date">{t('booking.dateTime')}</label>
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            showTimeSelect
            dateFormat="Pp"
            className="datepicker-input"
          />
        </div>

        <button type="submit" className="submit-btn">
        {t('booking.submit')}
        </button>
      </form>

    </div>
  );
};

export default MeetingRequestForm;
