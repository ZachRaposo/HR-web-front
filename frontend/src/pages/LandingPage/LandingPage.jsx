import React, { useEffect, useRef } from 'react';
import Navbar from '../../components/Navbar/Navbar.jsx';
import ScrollMagic from 'scrollmagic';
import 'scrollmagic/scrollmagic/uncompressed/plugins/debug.addIndicators'; // Ensure this shows debugging info
import { gsap } from 'gsap';
import './LandingPage.css';
import Services from '../../components/Services/Services.jsx';
import Insights from '../../components/Insights/Insights.jsx';


const LandingPage = () => {
  const controller = useRef(null);
  const scenes = useRef([]); // Stores scenes to clean them up later

  useEffect(() => {
    console.log('Setting up ScrollMagic for Insights');
    if (!controller.current) {
        controller.current = new ScrollMagic.Controller();
    }

    new ScrollMagic.Scene({
      triggerElement: '#services',
      triggerHook: 0.5, // Adjusted to trigger earlier in the viewport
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
    new ScrollMagic.Scene({
        triggerElement: '#insights',
        triggerHook: 0.5,
    })
        .setClassToggle('#insights', 'visible')
        .addIndicators({ name: 'Insights Trigger' })
        .on('enter', () => {
            console.log('Insights section entered');
            gsap.fromTo(
                '#insights h2',
                { opacity: 0, y: 100 },
                { opacity: 1, y: 0, duration: 1 },
            );
        })
        .addTo(controller.current);
        
  }, []);
  

  return (
    <div className="landing-page">
      <Navbar />
      <div className="hero-section">
        <div className="hero-content">
            <p>HR Consulting</p>
          <h1>Elevating HR Practices</h1>
          <button>Explore More</button>
        </div>
        <div className="hero-image">
          <img src="https://via.placeholder.com/600x600" alt="Hero" />
        </div>
      </div>

      <div id="insights" className='insights-section'>
        <Insights />
      </div>
      {/* Services Section */}
      <div id="services" className="services-section">
        <Services />
      </div>
    </div>
  );
};

export default LandingPage;
