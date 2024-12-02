import { useEffect, useState } from 'react';

const ColourChange = () => {
  const [theme, setTheme] = useState('light'); // Default to light

  useEffect(() => {
    const sections = document.querySelectorAll('div[data-theme]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const currentTheme = entry.target.getAttribute('data-theme');
            setTheme(currentTheme); // Update the theme state
          }
        });
      },
      { threshold: 0.8 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return theme;
};

export default ColourChange;
