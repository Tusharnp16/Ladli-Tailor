import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Scissors } from 'lucide-react';
import Home from './pages/Home';
import Measurements from './pages/Measurements';
import About from './pages/About';
import Developer from './pages/Developer';

function Navigation() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="container flex justify-between items-center">
        <Link to="/" className="brand">
          <Scissors className="text-accent" color="var(--color-accent)" size={28} />
          Ladli<span>Tailor</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About</Link>
          <Link to="/measurements" className={`nav-link ${location.pathname === '/measurements' ? 'active' : ''}`}>Measurements & Orders</Link>
          <Link to="/developer" className={`nav-link ${location.pathname === '/developer' ? 'active' : ''}`}>Developer</Link>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '3rem 0', marginTop: 'auto' }}>
      <div className="container text-center">
        <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
          <Scissors color="var(--color-accent)" size={24} />
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 'bold' }}>Ladli Tailor</span>
        </div>
        <p style={{ opacity: 0.7, maxWidth: '500px', margin: '0 auto 1.5rem auto' }}>
          Crafting bespoke elegance since 2010. Your premium destination for perfectly fitted ladies' tailoring, bridal wear, and custom designs.
        </p>
        <p style={{ opacity: 0.5, fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} Ladli Tailor. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navigation />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/measurements" element={<Measurements />} />
            <Route path="/developer" element={<Developer />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
