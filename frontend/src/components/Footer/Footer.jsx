import React from 'react';
import './Footer.css';
import { useTranslation } from 'react-i18next';


const Footer = () => {
    const {t} = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-section contact">
          <h3>{t('footer.contact')}</h3>
          <p>{t('footer.email')}: info@linhr.com</p>
          <p>{t('footer.phone')}: +1 (647) 875-8960 (Toronto, ON)</p>
          <p>{t('footer.phone')}: +1 (778) 308-9569 (Vancouver, BC)</p>
          <p>{t('footer.phone')}: +1 (514) 552-7466 (Montreal, QC)</p>
        </div>

        <div className="footer-section social">
          <h3>{t('footer.socialMedia')}</h3>
          <div className="social-icons">
            <a href="#" aria-label="Tiktok">
              <i className="fab fa-tiktok"></i>
            </a>
            <a href="https://ca.linkedin.com/company/linhr-consulting-inc." aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="#" aria-label="Instagram">
              <i className="fab fa-facebook-f"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {t('footer.bottom')}.</p>
      </div>
    </footer>
  );
};

export default Footer;
