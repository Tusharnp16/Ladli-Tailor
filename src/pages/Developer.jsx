import React from 'react';
import { Code, Terminal, Mail, Phone, Laptop, Database, Globe } from 'lucide-react';

function Developer() {
  return (
    <div className="fade-in container py-12">
      <div className="text-center mb-16">
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Meet the Developer</h1>
        <div style={{ width: '80px', height: '4px', backgroundColor: 'var(--color-accent)', margin: '0 auto' }}></div>
      </div>

      <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem' }}>
        <div className="flex flex-col items-center text-center">
          <div style={{
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-primary-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '2rem',
            border: '4px solid var(--color-accent)'
          }}>
            <Code color="var(--color-accent)" size={64} />
          </div>

          <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Tushar Parmar</h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--color-accent)', fontWeight: '500', marginBottom: '1.5rem' }}>Full Stack Engineer (React + Spring Boot)</p>

          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem', maxWidth: '600px' }}>
            I am a professional full-stack developer dedicated to architecting scalable, secure, and visually stunning web applications. With deep expertise in robust backend systems powered by Spring Boot and dynamic frontend interfaces crafted with React, I bridge the gap between complex logic and elegant user experiences.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', width: '100%', marginBottom: '3rem' }}>
            <div style={{ backgroundColor: 'var(--color-background)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <Globe size={28} color="var(--color-primary)" style={{ margin: '0 auto 0.75rem auto' }} />
              <h4 style={{ marginBottom: '0.2rem', fontSize: '1.1rem' }}>Frontend Edge</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>React.js, Modern UI/UX, Responsive Design</p>
            </div>

            <div style={{ backgroundColor: 'var(--color-background)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <Database size={28} color="var(--color-primary)" style={{ margin: '0 auto 0.75rem auto' }} />
              <h4 style={{ marginBottom: '0.2rem', fontSize: '1.1rem' }}>Backend Power</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Spring Boot, Java, RESTful APIs, Microservices</p>
            </div>

            <div style={{ backgroundColor: 'var(--color-background)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <Laptop size={28} color="var(--color-primary)" style={{ margin: '0 auto 0.75rem auto' }} />
              <h4 style={{ marginBottom: '0.2rem', fontSize: '1.1rem' }}>Engineering</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Clean Code, Modular Architecture, Agile Delivery</p>
            </div>
          </div>

          <div style={{ width: '100%', borderTop: '1px solid var(--color-border)', paddingTop: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Get In Touch</h3>
            <div className="flex gap-4 items-center justify-center" style={{ flexWrap: 'wrap' }}>
              <a href="tel:+917984569840" className="btn btn-primary" style={{ display: 'flex', gap: '0.75rem', minWidth: '220px', justifyContent: 'center' }}>
                <Phone size={20} color="currentColor" />
                <span>+91 7984569840</span>
              </a>
              <a href="mailto:tushar@example.com" className="btn btn-outline" style={{ display: 'flex', gap: '0.75rem', minWidth: '220px', justifyContent: 'center' }}>
                <Mail size={20} color="currentColor" />
                <span>Contact via Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Developer;
