import React from 'react';
import { ArrowUpRight, UserCheck, MessageSquare } from 'lucide-react';
import { Linkedin } from './SocialIcons';
import { motion } from 'framer-motion';

export default function LinkedInSection() {
  return (
    <section className="section" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div className="container">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="glass-card"
          style={{
            padding: '2.5rem',
            background: 'linear-gradient(135deg, rgba(10, 102, 194, 0.15), rgba(15, 23, 42, 0.9))',
            border: '1px solid rgba(10, 102, 194, 0.4)',
            borderRadius: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.4), 0 0 25px rgba(10, 102, 194, 0.2)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '1rem',
              background: '#0a66c2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 8px 20px rgba(10, 102, 194, 0.4)',
              flexShrink: 0
            }}>
              <Linkedin size={36} />
            </div>

            <div>
              <div style={{ fontSize: '0.85rem', color: '#38bdf8', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.2rem' }}>
                Professional Networking
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#f8fafc', marginBottom: '0.3rem' }}>
                Connect on LinkedIn
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#cbd5e1', maxWidth: '550px' }}>
                Let's connect regarding software engineering opportunities, Python development projects, and AI/ML internships.
              </p>
            </div>
          </div>

          <a
            href="https://www.linkedin.com/in/tamilselvan-a-636935331"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            style={{
              background: '#0a66c2',
              color: '#ffffff',
              fontWeight: '700',
              padding: '0.85rem 1.75rem',
              borderRadius: '0.75rem',
              boxShadow: '0 4px 15px rgba(10, 102, 194, 0.4)'
            }}
          >
            <Linkedin size={20} />
            <span>Connect on LinkedIn</span>
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
