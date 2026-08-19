import React from 'react';
import { Download, FileText, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ResumeCTA({ onOpenModal }) {
  return (
    <section className="section" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div className="container">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card"
          style={{
            padding: '3rem 2.5rem',
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.85))',
            border: '1px solid rgba(56, 189, 248, 0.35)',
            borderRadius: '1.5rem',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(6, 182, 212, 0.15)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Subtle Background Glow */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
            zIndex: 0
          }} />

          <div style={{ position: 'relative', zIndex: 1, maxWidth: '650px', margin: '0 auto' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.35rem 0.9rem',
              borderRadius: '9999px',
              background: 'rgba(56, 189, 248, 0.1)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              color: '#38bdf8',
              fontSize: '0.85rem',
              fontWeight: '600',
              marginBottom: '1rem'
            }}>
              <Sparkles size={14} />
              <span>Recruiter Action</span>
            </div>

            <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: '800', color: '#f8fafc', marginBottom: '1rem', lineHeight: '1.2' }}>
              Interested in my profile?
            </h2>

            <p style={{ fontSize: '1.05rem', color: '#cbd5e1', lineHeight: '1.7', marginBottom: '2rem' }}>
              Download my complete technical resume for offline evaluation, or contact me directly to discuss full-stack Python development and AI/ML internship roles.
            </p>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
              <a
                href="/resume/Tamilselvan_A_Resume.pdf"
                download="Tamilselvan_A_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ padding: '0.9rem 2rem', fontSize: '1.05rem' }}
              >
                <Download size={20} />
                <span>Download Resume (PDF)</span>
              </a>

              <button
                onClick={onOpenModal}
                className="btn btn-secondary"
                style={{ padding: '0.9rem 1.75rem', fontSize: '1rem' }}
              >
                <FileText size={18} />
                <span>Preview Resume Online</span>
              </button>
            </div>

            <div style={{
              marginTop: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1.5rem',
              fontSize: '0.85rem',
              color: '#94a3b8',
              flexWrap: 'wrap'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <CheckCircle2 size={14} color="#10b981" />
                <span>Verified CSE Student</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <CheckCircle2 size={14} color="#10b981" />
                <span>8.01 Academic CGPA</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <CheckCircle2 size={14} color="#10b981" />
                <span>Python & AI/ML Projects</span>
              </div>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
