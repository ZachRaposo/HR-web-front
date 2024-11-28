import React from 'react';
import './Services.css';

const Services = () =>{

    const handleBooking = (serviceType) => {
        window.location.href = `booking?service=${serviceType}`;
    };
    return (
        <div className='services-container'>
            <h2>Services</h2>
            <div className="pricing-container">
                {/* Service 1 */}
                <div className="pricing-card">
                    <h3>Basic Plan</h3>
                    <p>$100 / month</p>
                    <p>Essential HR services and support.</p>
                    <button onClick={() => handleBooking('basic')}>Book Now</button>
                </div>

                {/* Service 2 */}
                <div className="pricing-card">
                    <h3>Professional Plan</h3>
                    <p>$250 / month</p>
                    <p>Advanced HR services and strategic consulting.</p>
                    <button onClick={() => handleBooking('professional')}>Book Now</button>
                </div>

                {/* Service 3 */}
                <div className="pricing-card">
                    <h3>Premium Plan</h3>
                    <p>$500 / month</p>
                    <p>Comprehensive HR solutions with dedicated support.</p>
                    <button onClick={() => handleBooking('premium')}>Book Now</button>
                </div>
            </div>
        </div>
      
    );
};


export default Services;