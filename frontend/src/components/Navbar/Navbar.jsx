import Reactm, {useState, useEffect} from 'react';
import { Link } from 'react-scroll';
import {FaGlobe} from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [language, setLanguage] = useState('en');

  const handleLanguageChange = (lang) =>{
    setLanguage(lang);
    //add text change functionality here
    console.log(`Language changed to: ${lang}`);
  }
  
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      // Check when to change the navbar's appearance
      if (currentScroll > 100) {
        setIsScrolled(true);  // Example breakpoint
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
          LinHR
        </Link>
        <Link to="insights" smooth={true} duration={500} activeClass="active-link" className={`nav-link ${location.pathname === '/insights' ? 'active' : ''}`}>
          Insights
        </Link>
        <Link to="services" smooth={true} duration={500} className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}>
          Services
        </Link>
        <Link to="about-us" smooth={true} duration={500} className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>
          About Us
        </Link>
      </div>
      <div className="language-selector">
          <button className="language-button">
            <FaGlobe size={24} />
          </button>
          <div className="language-dropdown">
            <button onClick={() => handleLanguageChange('en')}>English</button>
            <button onClick={() => handleLanguageChange('zh')}>Mandarin</button>
            <button onClick={() => handleLanguageChange('fr')}>French</button>
          </div>
        </div>
    </nav>
  );
};

export default Navbar;
