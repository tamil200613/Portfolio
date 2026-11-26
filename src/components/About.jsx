import React from 'react';
import { User, Terminal, Cpu, TrendingUp, FileText, Camera, Globe, CheckCircle2, Code2, Brain } from 'lucide-react';
import { motion } from 'framer-motion';
import { focusAreas } from '../data/skills';

const focusIconMap = {
  Terminal: Terminal,
  Cpu: Cpu,
  TrendingUp: TrendingUp,
  FileText: FileText,
  Camera: Camera,
  Globe: Globe
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <User size={14} />
            <span>Candidate Overview</span>
          </div>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            A dedicated Final-year Computer Science and Engineering student passionate about building intelligent software systems.
          </p>
        </div>

        {/* About Main Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card"
          style={{ padding: '2.5rem', marginBottom: '3.5rem' }}
        >
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '2.5rem',
            alignItems: 'center'
          }}>
            
            {/* Bio Paragraphs */}
            <div style={{ gridColumn: 'span 12', '@media (min-width: 992px)': { gridColumn: 'span 7' } }} className="about-text-col">
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#f8fafc', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Brain color="#38bdf8" size={24} />
                <span>Engineering & AI Development Profile</span>
              </h3>

              <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '1.25rem' }}>
                I am a Final-year Computer Science and Engineering student at SRM Institute of Science and Technology, Ramapuram, Chennai. My technical focus centers on building robust Python software applications, backend REST APIs using Flask, and integrated AI/ML systems using Scikit-learn and TensorFlow/Keras.
              </p>

              <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                Through hands-on engineering projects, I have developed practical expertise in Natural Language Processing (NLP), Computer Vision (OpenCV), relational database design (MySQL, SQLite), and modern web interfaces using React and HTML/CSS. I leverage Git and GitHub for collaborative version control and prioritize clean code, reliability, and structured problem-solving.
              </p>

              {/* Bullet Highlights */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '0.85rem'
              }}>
                {[
                  'Python Backend Dev (Flask)',
                  'Machine Learning (Scikit-learn)',
                  'Deep Learning (TensorFlow/Keras)',
                  'NLP & ATS Resume Analysis',
                  'Computer Vision (OpenCV & CNNs)',
                  'Database Management (MySQL/SQLite)',
                  'Version Control (Git/GitHub)',
                  'Problem Solving & Teamwork'
                ].map((item, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="#38bdf8" />
                    <span style={{ fontSize: '0.9rem', color: '#e2e8f0', fontWeight: '500' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Overview Card Sidebar */}
            <div style={{ gridColumn: 'span 12', '@media (min-width: 992px)': { gridColumn: 'span 5' } }} className="about-side-col">
              <div style={{
                background: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(56, 189, 248, 0.2)',
                borderRadius: '1rem',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}>
                <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Candidate Information
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <span style={{ color: '#94a3b8' }}>Name:</span>
                    <span style={{ color: '#f8fafc', fontWeight: '600' }}>Tamilselvan A</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <span style={{ color: '#94a3b8' }}>Degree:</span>
                    <span style={{ color: '#f8fafc', fontWeight: '600' }}>B.Tech CSE (4th Year)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <span style={{ color: '#94a3b8' }}>Institution:</span>
                    <span style={{ color: '#f8fafc', fontWeight: '600' }}>SRM IST Ramapuram</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <span style={{ color: '#94a3b8' }}>Academic CGPA:</span>
                    <span style={{ color: '#10b981', fontWeight: '700' }}>8.01 / 10.0</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <span style={{ color: '#94a3b8' }}>Primary Language:</span>
                    <span style={{ color: '#38bdf8', fontWeight: '700' }}>Python</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#94a3b8' }}>Target Roles:</span>
                    <span style={{ color: '#f8fafc', fontWeight: '600' }}>Python Dev • AI/ML • Full-Stack</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* What I Focus On Subsection */}
        <div>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            textAlign: 'center',
            marginBottom: '2rem',
            color: '#f8fafc'
          }}>
            What I Focus On
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {focusAreas.map((area, index) => {
              const IconComponent = focusIconMap[area.icon] || Code2;
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="glass-card"
                  style={{ padding: '1.5rem' }}
                >
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '0.75rem',
                    background: 'rgba(56, 189, 248, 0.1)',
                    border: '1px solid rgba(56, 189, 248, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#38bdf8',
                    marginBottom: '1rem'
                  }}>
                    <IconComponent size={24} />
                  </div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f8fafc', marginBottom: '0.5rem' }}>
                    {area.title}
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: '1.6' }}>
                    {area.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>

      <style>{`
        @media (min-width: 992px) {
          .about-text-col {
            grid-column: span 7 !important;
          }
          .about-side-col {
            grid-column: span 5 !important;
          }
        }
      `}</style>
    </section>
  );
}
