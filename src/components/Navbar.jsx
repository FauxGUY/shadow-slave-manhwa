import { Link, useLocation } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isReading = location.pathname.includes('/chapter/');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isReading) return null; // Hide navbar while reading for immersion (we'll add a floating back button)

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '72px',
      background: scrolled ? 'rgba(3, 3, 5, 0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border-light)' : '1px solid transparent',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      transition: 'all 0.3s ease'
    }}>
      <div className="container navbar-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <BookOpen color="var(--text-primary)" size={24} />
          <span style={{ 
            fontSize: '1.4rem', 
            fontWeight: '700', 
            fontFamily: 'Cinzel, serif',
            letterSpacing: '1px'
          }}>
            SHADOW SLAVE
          </span>
        </Link>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link to="/" style={{ fontWeight: '500', fontSize: '0.95rem', color: 'var(--text-secondary)' }} onMouseOver={e => e.target.style.color='var(--text-primary)'} onMouseOut={e => e.target.style.color='var(--text-secondary)'}>Home</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
