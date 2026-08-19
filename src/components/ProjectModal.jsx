import React from 'react';
import { X, ExternalLink, CheckCircle2, Code2, AlertCircle, Sparkles, Layers } from 'lucide-react';
import { Github } from './SocialIcons';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="glass-card"
          onClick={(e) => e.stopPropagation()}
          style={{
            maxWidth: '800px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            borderRadius: '1.25rem',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            background: 'rgba(11, 17, 30, 0.95)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(6, 182, 212, 0.2)',
            padding: 0
          }}
        >
          {/* Modal Header Banner */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.95))',
            padding: '2rem 2rem 1.5rem 2rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            position: 'relative'
          }}>
            <button
              onClick={onClose}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                padding: '0.5rem',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#f8fafc',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              aria-label="Close project modal"
            >
              <X size={18} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
              <span className="badge badge-highlight">
                {project.category}
              </span>
              {project.featured && (
                <span className="badge" style={{ background: 'rgba(234, 179, 8, 0.15)', color: '#f59e0b', border: '1px solid rgba(234, 179, 8, 0.3)' }}>
                  ★ Featured Portfolio Project
                </span>
              )}
            </div>

            <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#f8fafc', marginBottom: '0.5rem' }}>
              {project.title}
            </h2>

            <p style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: '1.6' }}>
              {project.shortDesc}
            </p>
          </div>

          {/* Modal Body Details */}
          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            
            {/* Tech Stack */}
            <div>
              <h4 style={{ fontSize: '0.875rem', fontWeight: '700', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Code2 size={16} />
                <span>Tech Stack & Libraries</span>
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {project.techStack.map((tech) => (
                  <span key={tech} className="badge badge-highlight" style={{ fontSize: '0.85rem' }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Problem & Solution Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.25rem'
            }}>
              <div style={{
                background: 'rgba(239, 68, 68, 0.06)',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                borderRadius: '0.75rem',
                padding: '1.25rem'
              }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#f87171', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <AlertCircle size={16} />
                  <span>Problem Solved</span>
                </h4>
                <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: '1.6' }}>
                  {project.problem}
                </p>
              </div>

              <div style={{
                background: 'rgba(16, 185, 129, 0.06)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: '0.75rem',
                padding: '1.25rem'
              }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#34d399', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <CheckCircle2 size={16} />
                  <span>Technical Solution</span>
                </h4>
                <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: '1.6' }}>
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#f8fafc', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Sparkles size={16} color="#38bdf8" />
                <span>Key Features & Functional Modules</span>
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
                {project.keyFeatures.map((feat, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    background: 'rgba(30, 41, 59, 0.5)',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.5rem',
                    border: '1px solid rgba(255, 255, 255, 0.05)'
                  }}>
                    <CheckCircle2 size={16} color="#38bdf8" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.875rem', color: '#cbd5e1' }}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* My Contribution */}
            <div style={{
              background: 'rgba(56, 189, 248, 0.08)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              borderRadius: '0.75rem',
              padding: '1.25rem'
            }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#38bdf8', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Layers size={16} />
                <span>My Candidate Implementation & Contribution</span>
              </h4>
              <p style={{ fontSize: '0.925rem', color: '#e2e8f0', lineHeight: '1.6' }}>
                {project.myContribution}
              </p>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', paddingTop: '0.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <Github size={18} />
                  <span>View GitHub Repository</span>
                </a>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <ExternalLink size={18} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
