import React from 'react';
import { MapPin, Phone, Award, Scissors, Users } from 'lucide-react';

function About() {
  return (
    <div className="fade-in container py-12">
      <div className="text-center mb-12">
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>About Ladli Tailor</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Crafting bespoke elegance in Junagadh. Your trusted destination for perfectly fitted ladies' tailoring.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <img 
            src="/hero_tailor_studio.png" 
            alt="Ladli Tailor Studio" 
            style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', objectFit: 'cover', minHeight: '400px', width: '100%', backgroundColor: 'var(--color-primary-light)' }}
            onError={(e) => { e.target.style.display='none' }}
          />
        </div>
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--color-accent)' }}>Our Story</h2>
          <p style={{ marginBottom: '1rem', fontSize: '1.1rem', lineHeight: '1.8' }}>
            Located in the heart of <strong>Junagadh</strong>, Ladli Tailor has been a cornerstone of fashion and elegance for the community. Hosted and managed by <strong>Yogesh Parmar</strong>, we believe every piece of clothing should be an expression of the individual wearing it.
          </p>
          <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem', lineHeight: '1.8' }}>
            We specialize in bridal wear, intricate ethnic designs, and modern daily wear. Our commitment to quality, precision, and customer satisfaction sets us apart as the premier tailoring choice in the region.
          </p>
          
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', backgroundColor: 'var(--color-primary)', color: 'white', marginTop: '2rem' }}>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '50%' }}>
              <Phone color="var(--color-accent)" size={32} />
            </div>
            <div>
              <h3 style={{ color: 'white', margin: 0, fontSize: '1.2rem' }}>Contact Yogesh Parmar</h3>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-accent)', margin: '0.2rem 0 0 0' }}>+91 9099116190</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 text-center mt-12">
        <div className="card">
          <MapPin color="var(--color-accent)" size={48} style={{ margin: '0 auto 1rem auto' }} />
          <h3>Location</h3>
          <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Junagadh, Gujarat</p>
        </div>
        <div className="card">
          <Scissors color="var(--color-accent)" size={48} style={{ margin: '0 auto 1rem auto' }} />
          <h3>Expertise</h3>
          <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Bespoke Ladies' Tailoring & Bridal Wear</p>
        </div>
        <div className="card">
          <Users color="var(--color-accent)" size={48} style={{ margin: '0 auto 1rem auto' }} />
          <h3>Founder</h3>
          <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Yogesh Parmar</p>
        </div>
      </div>
    </div>
  );
}

export default About;
