import React, { useEffect, useRef } from 'react';
import Navbar from '../../components/Navbar/Navbar.jsx';
import ScrollMagic from 'scrollmagic';
import 'scrollmagic/scrollmagic/uncompressed/plugins/debug.addIndicators'; // Ensure this shows debugging info
import { gsap } from 'gsap';
import './LandingPage.css';
import { Link } from 'react-scroll';
import HeroImage from '../../assets/hero-image.jpg';
import Footer from '../../components/Footer/Footer.jsx';
import Services from '../../components/Services/Services.jsx';
import Insights from '../../components/Insights/Insights.jsx';
import HuaweiLogo from '../../assets/Huawei_Standard_logo.svg.png';
import NxcloudLogo from '../../assets/nxcloud_logo.png';
import PetawiseLogo from '../../assets/petawise-logo.png';
import YealinkLogo from '../../assets/Yealink_logo.png';
import ChinamobileLogo from '../../assets/chinamobile-logo.png';
import GreencityLogo from '../../assets/Green-City-Logo-Nav.png';
import HaidilaoLogo from '../../assets/Haidilao_logo.png';
import HikvisionLogo from '../../assets/Hikvision_logo.svg.png';
import HisenseLogo from '../../assets/Hisense.svg.png';
import RealmeLogo from '../../assets/realme_logo.png';
import WondershareLogo from '../../assets/wondershare_logo.png';
import AbcLogo from '../../assets/ABC_logo.png';
import JycareLogo from '../../assets/jycare_logo.png';
import CrmediconLogo from '../../assets/crmedicon_logo.png';
import GeneseeqLogo from '../../assets/geneseeq_logo.png';
import TopfarLogo from '../../assets/topfar_logo.png';

const LandingPage = () => {
  const controller = useRef(null);
  const scenes = useRef([]); // Stores scenes to clean them up later

  useEffect(() => {
    console.log('Setting up ScrollMagic for Insights');
    if (!controller.current) {
        controller.current = new ScrollMagic.Controller();
    }

    //Services popup animation
    new ScrollMagic.Scene({
      triggerElement: '#services',
      triggerHook: 0.5, // Adjusted to trigger earlier in the viewport
    })
      .setClassToggle('#services', 'visible') // Adds 'visible' class on enter

      .on('enter', () => {
        gsap.fromTo(
          '#services h2',
          { opacity: 0, y: 100 },
          { opacity: 1, y: 0, duration: 1 }
        );
      })
      .addTo(controller.current);

    //Insights popup animation
    new ScrollMagic.Scene({
        triggerElement: '#insights',
        triggerHook: 0.5,
    })
        .setClassToggle('#insights', 'visible')

        .on('enter', () => {
            console.log('Insights section entered');
            gsap.fromTo(
                '#insights h2',
                { opacity: 0, y: 100 },
                { opacity: 1, y: 0, duration: 1 },
            );
        })
        .addTo(controller.current);

    //About us popup animation
    new ScrollMagic.Scene({
      triggerElement: '#about-us',
      triggerHook: 0.5,
    })
      .setClassToggle('#about-us', 'visible')

      .on('enter', () => {
        gsap.fromTo(
          '#about-us h2',
          { opacity: 0, y: 100 },
          { opacity: 1, y: 0, duration: 1 }
        );
      })
      .addTo(controller.current);

    //Client Logo popup animation
    new ScrollMagic.Scene({
      triggerElement: '#our-clients',
      triggerHook: 0.6,
    })
      .on('enter', () => {
        gsap.fromTo(
          '.clients-logos img',
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            stagger: 0.2, // Each logo animates in sequence
            ease: 'back.out(1.7)', // Smooth popping effect
          }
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
          <button><Link to="about-us" smooth={true} duration={500} className='hero-section-button'>
            Explore More
          </Link></button>

        </div>
        <div className="hero-image">
          <img src={HeroImage} alt="Hero" />
        </div>
      </div>

      <div id="insights" className='insights-section'>
        <Insights />
      </div>
      {/* Services Section */}
      <div id="services" className="services-section">
        <Services />
      </div>
       {/* About Us Section */}
       <div id="about-us" className="about-us-section">
        <h2>About Us</h2>
        <h4>Our Expertise</h4>
        <p>
          LinHR is a leading Canadian HR consulting firm with a proven track record of delivering top-notch HR services. Specializing in supporting Chinese SMEs, we offer a range of services
          including talent searches, employment legislation guidance, organizational development strategies, and compensation management solutions. Our commitment to continuous improvement
          ensures that we provide high-quality consulting services tailored to meet your HR needs.
        </p>
      </div>
        {/* Our Clients Section */}
        <div id='our-clients' className="our-clients-section">
          <h3>Our Clients</h3>
          <div className="clients-logos">
            
            <img src={HuaweiLogo} alt="Client 1" />
            <img src={NxcloudLogo} alt="Client 2" />
            <img src={PetawiseLogo} alt="Client 3" />
            <img src={YealinkLogo} alt="Client 4" />
            <img src={ChinamobileLogo} alt="Client 5" />
            <img src={GreencityLogo} alt="Client 6" />
            <img src={HaidilaoLogo} alt="Client 7" />
            <img src={HikvisionLogo} alt="Client 8" />
            <img src={HisenseLogo} alt="Client 9" />
            <img src={RealmeLogo} alt="Client 10" />
            <img src={WondershareLogo} alt="Client 11" />
            <img src={AbcLogo} alt="Client 12" />
            <img src={JycareLogo} alt="Client 13" />
            <img src={CrmediconLogo} alt="Client 14" />
            <img src={GeneseeqLogo} alt="Client 15" />
            <img src={TopfarLogo} alt="Client 16" />
          </div>
        </div>
        <Footer />
    </div>
  );
};

export default LandingPage;
