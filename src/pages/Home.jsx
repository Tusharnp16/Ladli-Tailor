import React from 'react';
import { Scissors, Ruler, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: 'url(/hero_tailor_studio.png)' }}>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1>Elegance Tailored to Perfection</h1>
          <p>Experience the finest ladies' tailoring, where every stitch is crafted with passion and precision. Custom designs, bridal wear, and perfect alterations.</p>
          <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
            <Link to="/measurements" className="btn btn-accent">Manage Bookings</Link>
            <a href="#services" className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}>Our Services</a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2>Our Expertise</h2>
            <p style={{ color: 'var(--color-text-muted)', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto' }}>
              We specialize in creating bespoke garments that celebrate your unique style and perfect fit.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div style={{ backgroundColor: 'rgba(183, 141, 101, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                <Scissors color="var(--color-accent)" size={32} />
              </div>
              <h3 style={{ marginBottom: '1rem' }}>Custom Stitching</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>From elegant evening gowns to sophisticated daily wear, we bring your vision to life with precision.</p>
            </div>

            <div className="card text-center">
              <div style={{ backgroundColor: 'rgba(183, 141, 101, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                <Heart color="var(--color-accent)" size={32} />
              </div>
              <h3 style={{ marginBottom: '1rem' }}>Bridal Trousseau</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>Exquisite bridal collections and bridesmaid dresses tailored for your most special day.</p>
            </div>

            <div className="card text-center">
              <div style={{ backgroundColor: 'rgba(183, 141, 101, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                <Ruler color="var(--color-accent)" size={32} />
              </div>
              <h3 style={{ marginBottom: '1rem' }}>Perfect Alterations</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>Expert fitting and alteration services to make your existing wardrobe look and feel brand new.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Showcase */}
      <section className="py-20" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="/tailor_tools.png" 
              alt="Tailor Tools" 
              style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)' }} 
            />
          </div>
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '2.5rem' }}>The Art of Tailoring</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
              At Ladli Tailor, we believe that clothing should be an extension of your personality. With decades of experience, our master tailors craft garments that drape flawlessly, ensuring you look and feel your absolute best.
            </p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {[
                'Premium fabric selection assistance',
                'Detailed body profile measurements',
                'Intricate hand embroidery and detailing',
                'Timely delivery and trial fittings'
              ].map((item, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--color-primary)', fontWeight: '500' }}>
                  <Star size={20} color="var(--color-accent)" fill="var(--color-accent)" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
