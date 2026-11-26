import React from 'react';
import { Award, FolderCode, Terminal, Brain, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const snapshotItems = [
  {
    icon: Award,
    stat: "8.01 CGPA",
    label: "Computer Science & Engineering",
    desc: "SRM IST Ramapuram • 4th Year",
    accentColor: "#38bdf8",
    gradient: "linear-gradient(135deg, rgba(56, 189, 248, 0.15), rgba(56, 189, 248, 0.03))"
  },
  {
    icon: FolderCode,
    stat: "4+ Projects",
    label: "Software & AI Applications",
    desc: "NLP, Computer Vision, Flask, MySQL",
    accentColor: "#06b6d4",
    gradient: "linear-gradient(135deg, rgba(6, 182, 212, 0.15), rgba(6, 182, 212, 0.03))"
  },
  {
    icon: Terminal,
    stat: "Python",
    label: "Backend & AI/ML Development",
    desc: "Flask REST APIs • Scikit-learn",
    accentColor: "#6366f1",
    gradient: "linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(99, 102, 241, 0.03))"
  },
  {
    icon: Brain,
    stat: "AI / ML",
    label: "NLP • Computer Vision • ML",
    desc: "TensorFlow • Keras • OpenCV",
    accentColor: "#14b8a6",
    gradient: "linear-gradient(135deg, rgba(20, 184, 166, 0.15), rgba(20, 184, 166, 0.03))"
  }
];

export default function RecruiterSnapshot() {
  return (
    <section style={{ padding: '1.5rem 0 3.5rem 0', position: 'relative', zIndex: 5 }}>
      <div className="container">
        {/* Recruiter Snapshot Container Box */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(56, 189, 248, 0.25)',
          borderRadius: '1.25rem',
          padding: '1.75rem',
          boxShadow: '0 15px 35px rgba(0,0,0,0.4), 0 0 25px rgba(6, 182, 212, 0.1)'
        }}>
          {/* Header Label */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.25rem',
            paddingBottom: '0.75rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            flexWrap: 'wrap',
            gap: '0.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} color="#38bdf8" />
              <span style={{ fontSize: '0.875rem', fontWeight: '700', color: '#f8fafc', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                Recruiter Quick Snapshot
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#94a3b8' }}>
              <CheckCircle2 size={14} color="#10b981" />
              <span>Verified Qualifications & Academic Standing</span>
            </div>
          </div>

          {/* 4 Cards Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '1.25rem'
          }}>
            {snapshotItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  style={{
                    background: item.gradient,
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '0.875rem',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.3s ease'
                  }}
                  className="snapshot-card"
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '0.625rem',
                      background: 'rgba(9, 13, 22, 0.6)',
                      border: `1px solid ${item.accentColor}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: item.accentColor
                    }}>
                      <Icon size={22} />
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: '600', color: item.accentColor, background: `${item.accentColor}15`, padding: '0.2rem 0.6rem', borderRadius: '9999px' }}>
                      Key Metric
                    </span>
                  </div>

                  <div>
                    <div style={{
                      fontSize: '1.6rem',
                      fontWeight: '800',
                      color: '#f8fafc',
                      letterSpacing: '-0.02em',
                      lineHeight: '1.2',
                      marginBottom: '0.25rem'
                    }}>
                      {item.stat}
                    </div>
                    <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#e2e8f0', marginBottom: '0.2rem' }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: '500' }}>
                      {item.desc}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .snapshot-card:hover {
          transform: translateY(-3px);
          border-color: rgba(56, 189, 248, 0.35) !important;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </section>
  );
}
