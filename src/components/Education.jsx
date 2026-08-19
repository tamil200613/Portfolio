import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, CheckCircle2, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { educationData } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <GraduationCap size={14} />
            <span>Academic Credentials</span>
          </div>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Formal undergraduate engineering degree program in Computer Science & Engineering.
          </p>
        </div>

        {/* Education Card Grid */}
        <div style={{ maxWidth: '850px', margin: '0 auto' }}>
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="glass-card"
              style={{
                padding: '2.25rem',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.85))'
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.25rem'
              }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '0.85rem',
                    background: 'rgba(56, 189, 248, 0.12)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#38bdf8',
                    flexShrink: 0
                  }}>
                    <GraduationCap size={28} />
                  </div>

                  <div>
                    <span className="badge badge-highlight" style={{ marginBottom: '0.35rem' }}>
                      {edu.status}
                    </span>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#f8fafc', lineHeight: '1.2' }}>
                      {edu.degree}
                    </h3>
                    <div style={{ fontSize: '1.05rem', fontWeight: '600', color: '#38bdf8', marginTop: '0.2rem' }}>
                      {edu.institution}
                    </div>
                  </div>
                </div>

                {/* CGPA Badge */}
                <div style={{
                  background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(99, 102, 241, 0.2))',
                  border: '1px solid rgba(56, 189, 248, 0.4)',
                  borderRadius: '0.75rem',
                  padding: '0.75rem 1.25rem',
                  textAlign: 'center',
                  boxShadow: '0 0 15px rgba(6, 182, 212, 0.2)'
                }}>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '700' }}>
                    Cumulative CGPA
                  </div>
                  <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#10b981', lineHeight: '1.1' }}>
                    {edu.cgpa}
                  </div>
                </div>
              </div>

              {/* Meta Info Line */}
              <div style={{
                display: 'flex',
                gap: '1.5rem',
                flexWrap: 'wrap',
                paddingBottom: '1.25rem',
                marginBottom: '1.25rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                fontSize: '0.9rem',
                color: '#94a3b8'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Calendar size={16} color="#38bdf8" />
                  <span>Duration: <strong style={{ color: '#e2e8f0' }}>{edu.period}</strong></span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <MapPin size={16} color="#38bdf8" />
                  <span>Location: <strong style={{ color: '#e2e8f0' }}>{edu.location}</strong></span>
                </div>
              </div>

              {/* Coursework & Highlights */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <BookOpen size={16} color="#38bdf8" />
                  <span>Key Academic Focus & Coursework</span>
                </div>
                {edu.highlights.map((h, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="#10b981" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: '1.6' }}>{h}</span>
                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
