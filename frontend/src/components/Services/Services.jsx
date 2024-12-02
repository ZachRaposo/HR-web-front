import React from 'react';
import './Services.css';
import { useTranslation } from 'react-i18next';


const Services = () =>{
    const {t} = useTranslation();

    const handleBooking = (serviceType) => {
        window.location.href = `booking?service=${serviceType}`;
    };
    return (
        <div className='services-container'>
            <h2>{t('services.title')}</h2>
            <div className="pricing-container">
                {/* Service 1 */}
                <div className="pricing-card">
                    <h3>{t('services.service1.name')}</h3>
                    <p>{t('services.service1.price')}</p>
                    <p>{t('services.service1.description')}</p>
                    <button onClick={() => handleBooking('basic')}>{t('services.button')}</button>
                </div>

                {/* Service 2 */}
                <div className="pricing-card">
                    <h3>{t('services.service2.name')}</h3>
                    <p>{t('services.service2.price')}</p>
                    <p>{t('services.service2.description')}</p>
                    <button onClick={() => handleBooking('professional')}>{t('services.button')}</button>
                </div>

                {/* Service 3 */}
                <div className="pricing-card">
                    <h3>{t('services.service3.name')}</h3>
                    <p>{t('services.service3.price')}</p>
                    <p>{t('services.service3.description')}</p>
                    <button onClick={() => handleBooking('premium')}>{t('services.button')}</button>
                </div>
            </div>
        </div>
      
    );
};


export default Services;