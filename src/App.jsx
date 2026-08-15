import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Chapter from './pages/Chapter';
import Admin from './pages/Admin';
import Copyright from './pages/Copyright';
import { initStore } from './store';

function App() {
  useEffect(() => {
    initStore();
  }, []);

  return (
    <Router>
      <Navbar />
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chapter/:id" element={<Chapter />} />
            <Route path="/open" element={<Admin />} />
            <Route path="/copyright" element={<Copyright />} />
          </Routes>
        </div>
        <footer style={{ 
          textAlign: 'center', 
          padding: '3rem 1.5rem', 
          borderTop: '1px solid var(--border-light)', 
          background: 'var(--bg-base)'
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            © {new Date().getFullYear()} Shadow Slave Fan Translation & Manhwa. <br/>
            <Link to="/copyright" style={{ color: 'var(--text-secondary)', textDecoration: 'underline', marginTop: '0.5rem', display: 'inline-block' }}>Copyright Removal Request</Link>
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
