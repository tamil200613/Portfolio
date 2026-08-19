import React from 'react';
import { Trophy, Award, GraduationCap, Code, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { achievementsData } from '../data/achievements';

const iconMap = {
  Award: Award,
  GraduationCap: GraduationCap,
  Code: Code,
  Trophy: Trophy
};

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Trophy size={14} />
            <span>Honors & Highlights</span>
          </div>
          <h2 className="section-title">Achievements</h2>
          <p className="section-subtitle">
            Technical showcases, academic honors, and engineering project presentations.
          </p>
        </div>

        {/* Achievements Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {achievementsData.map((ach, idx) => {
            const IconComponent = iconMap[ach.icon] || Trophy;
            return (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card"
                style={{ padding: '1.75rem' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
                  <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '0.75rem',
                    background: 'rgba(56, 189, 248, 0.12)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#38bdf8',
                    flexShrink: 0
                  }}>
                    <IconComponent size={22} />
                  </div>
                  <div>
                    <span className="badge badge-highlight" style={{ fontSize: '0.75rem', marginBottom: '0.2rem' }}>
                      {ach.category}
                    </span>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#f8fafc', lineHeight: '1.3' }}>
                      {ach.title}
                    </h3>
                  </div>
                </div>

                <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#38bdf8', marginBottom: '0.5rem' }}>
                  {ach.organization} • {ach.date}
                </div>

                <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: '1.6' }}>
                  {ach.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
