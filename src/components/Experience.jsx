import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="section" style={{ background: 'rgba(15, 23, 42, 0.4)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Briefcase size={14} />
            <span>Practical Background</span>
          </div>
          <h2 className="section-title">Experience & Training</h2>
          <p className="section-subtitle">
            Hands-on technical implementation, academic projects, and software engineering practical work.
          </p>
        </div>

        {/* Experience Timeline */}
        <div style={{ maxWidth: '850px', margin: '0 auto', position: 'relative' }}>
          
          {/* Vertical Timeline Line */}
          <div style={{
            position: 'absolute',
            left: '24px',
            top: '20px',
            bottom: '20px',
            width: '2px',
            background: 'linear-gradient(to bottom, #38bdf8 0%, rgba(56, 189, 248, 0.2) 100%)',
            borderRadius: '2px'
          }} />

          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              style={{
                position: 'relative',
                paddingLeft: '4rem',
                marginBottom: '2.5rem'
              }}
            >
              {/* Timeline Marker Dot */}
              <div style={{
                position: 'absolute',
                left: '12px',
                top: '0',
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                background: '#090d16',
                border: '3px solid #38bdf8',
                boxShadow: '0 0 12px rgba(56, 189, 248, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 2
              }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8' }} />
              </div>

              {/* Experience Glass Card */}
              <div className="glass-card" style={{ padding: '1.75rem' }}>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div>
                    <span className="badge badge-highlight" style={{ marginBottom: '0.4rem' }}>
                      {exp.type}
                    </span>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#f8fafc', lineHeight: '1.3' }}>
                      {exp.role}
                    </h3>
                    <div style={{ fontSize: '0.95rem', fontWeight: '600', color: '#38bdf8' }}>
                      {exp.organization}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem', fontSize: '0.85rem', color: '#94a3b8' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Calendar size={14} color="#38bdf8" />
                      <span style={{ fontWeight: '600', color: '#e2e8f0' }}>{exp.period}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <MapPin size={14} color="#94a3b8" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '0.95rem', color: '#cbd5e1', marginBottom: '1.25rem', lineHeight: '1.6' }}>
                  {exp.description}
                </p>

                {/* Achievements & Responsibilities */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {exp.highlights.map((item, hIdx) => (
                    <div key={hIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                      <ChevronRight size={16} color="#38bdf8" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: '1.5' }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
