import React from 'react';
import { Code, Brain, Server, Layout, Database, Wrench, Terminal, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';

const categoryIconMap = {
  Code: Code,
  Brain: Brain,
  Server: Server,
  Layout: Layout,
  Database: Database,
  Wrench: Wrench
};

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ background: 'rgba(15, 23, 42, 0.4)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Terminal size={14} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Categorized technical stack focused on Python backend engineering, AI/ML pipelines, and modern web application development.
          </p>
        </div>

        {/* Skill Categories Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '1.75rem'
        }}>
          {skillCategories.map((cat, idx) => {
            const IconComponent = categoryIconMap[cat.icon] || Code;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card"
                style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  {/* Category Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '0.625rem',
                      background: 'rgba(6, 182, 212, 0.12)',
                      border: '1px solid rgba(6, 182, 212, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#38bdf8'
                    }}>
                      <IconComponent size={22} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#f8fafc' }}>
                        {cat.title}
                      </h3>
                      <span style={{ fontSize: '0.8rem', color: '#38bdf8', fontWeight: '600' }}>
                        {cat.skills.length} Key Competencies
                      </span>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '1.25rem', lineHeight: '1.5' }}>
                    {cat.description}
                  </p>

                  {/* Skills Badges Grid */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          padding: '0.45rem 0.85rem',
                          borderRadius: '0.5rem',
                          background: skill.highlight ? 'rgba(6, 182, 212, 0.12)' : 'rgba(30, 41, 59, 0.8)',
                          border: skill.highlight ? '1px solid rgba(6, 182, 212, 0.35)' : '1px solid rgba(255, 255, 255, 0.08)',
                          transition: 'all 0.2s ease'
                        }}
                        className="skill-badge"
                      >
                        <CheckCircle2 size={13} color={skill.highlight ? '#38bdf8' : '#94a3b8'} />
                        <span style={{ fontSize: '0.875rem', fontWeight: skill.highlight ? '700' : '500', color: skill.highlight ? '#f8fafc' : '#cbd5e1' }}>
                          {skill.name}
                        </span>
                        <span style={{ fontSize: '0.725rem', color: skill.highlight ? '#38bdf8' : '#64748b', marginLeft: '0.15rem' }}>
                          • {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      <style>{`
        .skill-badge:hover {
          transform: translateY(-2px);
          border-color: rgba(56, 189, 248, 0.5) !important;
          background: rgba(30, 41, 59, 0.95) !important;
        }
      `}</style>
    </section>
  );
}
