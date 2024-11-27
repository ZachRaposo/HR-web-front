import React, { useEffect, useRef } from 'react';
import Navbar from '../../components/Navbar/Navbar.jsx';
import ScrollMagic from 'scrollmagic';
import 'scrollmagic/scrollmagic/uncompressed/plugins/debug.addIndicators'; // Ensure this shows debugging info
import { gsap } from 'gsap';
import './LandingPage.css';

const LandingPage = () => {
  const controller = useRef(null);

  useEffect(() => {
    controller.current = new ScrollMagic.Controller();

    new ScrollMagic.Scene({
      triggerElement: '#services',
      triggerHook: 0.9, // Adjusted to trigger earlier in the viewport
    })
      .setClassToggle('#services', 'visible') // Adds 'visible' class on enter
      .addIndicators({ name: 'Services Trigger' }) // Debugging
      .on('enter', () => {
        gsap.fromTo(
          '#services h2',
          { opacity: 0, y: 100 },
          { opacity: 1, y: 0, duration: 1 }
        );
      })
      .addTo(controller.current);
  }, []);

  return (
    <div className="landing-page">
      <Navbar />
      <div className="hero-section">
        <div className="hero-content">
          <h1>Expand Globally with LinHR</h1>
          <button>Get Started</button>
        </div>
        <div className="hero-image">
          <img src="https://via.placeholder.com/600x600" alt="Hero" />
        </div>
      </div>

      {/* Services Section */}
      <div id="services" className="services-section">
        <h2>Our Services</h2>
      </div>
    </div>
  );
};

export default LandingPage;
