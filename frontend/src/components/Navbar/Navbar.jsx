import Reactm, {useState, useEffect} from 'react';
import { Link } from 'react-scroll';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  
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
    </nav>
  );
};

export default Navbar;
