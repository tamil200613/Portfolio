import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer style={{
      background: '#060a12',
      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      paddingTop: '4rem',
      paddingBottom: '2.5rem',
      position: 'relative',
      zIndex: 10
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2.5rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          
          {/* Col 1: Branding & Intro */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #06b6d4, #6366f1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '800',
                color: '#040914',
                fontSize: '1.1rem'
              }}>
                TA
              </div>
              <span style={{ fontWeight: '800', fontSize: '1.2rem', color: '#f8fafc' }}>
                Tamilselvan A
              </span>
            </div>

            <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: '1.6', marginBottom: '1.25rem' }}>
              Computer Science & Engineering Student | Python | AI/ML
            </p>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a
                href="https://github.com/tamil200613"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '0.5rem',
                  background: 'rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#cbd5e1'
                }}
              >
                <Github size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/tamilselvan-a-636935331"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '0.5rem',
                  background: 'rgba(10, 102, 194, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0a66c2'
                }}
              >
                <Linkedin size={18} />
              </a>

              <a
                href="mailto:tamilselvan200613@gmail.com"
                aria-label="Email"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '0.5rem',
                  background: 'rgba(6, 182, 212, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#38bdf8'
                }}
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#f8fafc', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>
              Quick Links
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Me', href: '#about' },
                { label: 'Technical Skills', href: '#skills' },
                { label: 'Featured Projects', href: '#projects' },
                { label: 'Contact', href: '#contact' }
              ].map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{ color: '#94a3b8', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.target.style.color = '#38bdf8'}
                  onMouseLeave={(e) => e.target.style.color = '#94a3b8'}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Academic & Stack */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#f8fafc', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>
              Academic & Core Stack
            </h4>
            <div style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: '1.7' }}>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong style={{ color: '#e2e8f0' }}>SRM Institute of Science and Technology</strong><br />
                Ramapuram, Chennai • B.Tech CSE
              </p>
              <p>
                <strong style={{ color: '#10b981' }}>CGPA: 8.01 / 10.0</strong><br />
                Python • Flask • AI/ML • NLP • Vision
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '2rem',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.85rem',
          color: '#64748b'
        }}>
          <div>
            © 2026 Tamilselvan A. All rights reserved. Recruiter-optimized developer portfolio.
          </div>

          <button
            onClick={scrollToTop}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#38bdf8',
              fontSize: '0.85rem',
              fontWeight: '600'
            }}
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>

      </div>
    </footer>
  );
}
