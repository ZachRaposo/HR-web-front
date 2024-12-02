import React, {useState, useEffect} from 'react';
import { Link } from 'react-scroll';
import {FaGlobe} from 'react-icons/fa';
import './Navbar.css';
import { useTranslation } from 'react-i18next';
import ColourChange from '../colourChange/colourChange';


const Navbar = ({theme}) => {
  ColourChange();
  const [isScrolled, setIsScrolled] = useState(false);
  const {i18n} = useTranslation();
  const {t} = useTranslation();

  const handleLanguageChange = (lang) =>{
    i18n.changeLanguage(lang);
    //add text change functionality here
    console.log(`Language changed to: ${lang}`);
  };
  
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
    <nav className={`navbar ${theme}`}>
      <div className="navbar-container">
        <Link to="/" className={`nav-link`}>
          LinHR
        </Link>
        <Link to="insights" smooth={true} duration={500} activeClass="active-link" className={`nav-link`}>
          {t('header.insights')}
        </Link>
        <Link to="services" smooth={true} duration={500} className={`nav-link`}>
        {t('header.services')}
        </Link>
        <Link to="about-us" smooth={true} duration={500} className={`nav-link`}>
        {t('header.about')}
        </Link>
      </div>
      <div className="language-selector">
          <button className="language-button">
            <FaGlobe size={24} />
          </button>
          <div className="language-dropdown">
            <button onClick={() => handleLanguageChange('en')}>{t('languageSwitcher.english')}</button>
            <button onClick={() => handleLanguageChange('zh')}>{t('languageSwitcher.mandarin')}</button>
            <button onClick={() => handleLanguageChange('fr')}>{t('languageSwitcher.french')}</button>
          </div>
        </div>
    </nav>
  );
};

export default Navbar;
