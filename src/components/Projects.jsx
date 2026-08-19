import React, { useState } from 'react';
import { FolderCode, ExternalLink, CheckCircle2, ArrowRight, Sparkles, Layers, Cpu, Code2 } from 'lucide-react';
import { Github } from './SocialIcons';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projects';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const featuredProject = projectsData.find(p => p.featured) || projectsData[0];
  const secondaryProjects = projectsData.filter(p => p.id !== featuredProject.id);

  return (
    <section id="projects" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <FolderCode size={14} />
            <span>Key Engineering Works</span>
          </div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Software applications, machine learning architectures, and full-stack projects highlighting practical Python development, NLP, and computer vision.
          </p>
        </div>

        {/* 1. FEATURED PROJECT (LARGER CARD LAYOUT) */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card"
            style={{
              padding: '2.5rem',
              marginBottom: '3rem',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(17, 24, 39, 0.85))',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(6, 182, 212, 0.15)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span className="badge badge-highlight" style={{ background: 'rgba(56, 189, 248, 0.15)', padding: '0.4rem 0.9rem', fontSize: '0.85rem' }}>
                  ★ {featuredProject.badgeText}
                </span>
                <span style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: '500' }}>
                  {featuredProject.category}
                </span>
              </div>
              <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <CheckCircle2 size={14} /> Recruitment Platform Architecture
              </span>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: '2.5rem',
              alignItems: 'center'
            }}>
              
              {/* Left Details */}
              <div style={{ gridColumn: 'span 12', '@media (min-width: 992px)': { gridColumn: 'span 7' } }} className="featured-left">
                <h3 style={{ fontSize: '1.85rem', fontWeight: '800', color: '#f8fafc', marginBottom: '1rem', lineHeight: '1.25' }}>
                  {featuredProject.title}
                </h3>

                <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                  {featuredProject.shortDesc}
                </p>

                {/* Problem & Solution Block */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.5rem' }}>
                  <div style={{ background: 'rgba(30, 41, 59, 0.6)', padding: '0.85rem 1.1rem', borderRadius: '0.625rem', borderLeft: '3px solid #38bdf8' }}>
                    <strong style={{ color: '#38bdf8', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'block', marginBottom: '0.2rem' }}>
                      Problem Solved:
                    </strong>
                    <span style={{ fontSize: '0.9rem', color: '#e2e8f0' }}>{featuredProject.problem}</span>
                  </div>

                  <div style={{ background: 'rgba(30, 41, 59, 0.6)', padding: '0.85rem 1.1rem', borderRadius: '0.625rem', borderLeft: '3px solid #10b981' }}>
                    <strong style={{ color: '#10b981', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'block', marginBottom: '0.2rem' }}>
                      Technical Solution:
                    </strong>
                    <span style={{ fontSize: '0.9rem', color: '#e2e8f0' }}>{featuredProject.solution}</span>
                  </div>
                </div>

                {/* Contribution */}
                <div style={{ marginBottom: '1.5rem', background: 'rgba(6, 182, 212, 0.06)', padding: '0.85rem 1.1rem', borderRadius: '0.625rem', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
                  <strong style={{ color: '#06b6d4', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.3rem' }}>
                    <Layers size={14} /> My Implementation Work:
                  </strong>
                  <span style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>{featuredProject.myContribution}</span>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <a
                    href={featuredProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <Github size={18} />
                    <span>View GitHub Code</span>
                  </a>

                  {featuredProject.liveDemoUrl && (
                    <a
                      href={featuredProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      <ExternalLink size={18} />
                      <span>Live Demo</span>
                    </a>
                  )}

                  <button
                    onClick={() => setSelectedProject(featuredProject)}
                    className="btn btn-outline"
                  >
                    <span>Full Details</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              {/* Right Side: Key Features Card Visual */}
              <div style={{ gridColumn: 'span 12', '@media (min-width: 992px)': { gridColumn: 'span 5' } }} className="featured-right">
                <div style={{
                  background: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '1rem',
                  padding: '1.5rem',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.4)'
                }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: '700', color: '#f8fafc', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Sparkles size={16} color="#38bdf8" />
                    <span>Key System Capabilities</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {featuredProject.keyFeatures.map((feat, idx) => (
                      <div key={idx} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.6rem',
                        fontSize: '0.875rem',
                        color: '#cbd5e1'
                      }}>
                        <CheckCircle2 size={16} color="#38bdf8" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Technologies Used:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {featuredProject.techStack.map(t => (
                        <span key={t} className="badge badge-highlight" style={{ fontSize: '0.75rem' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* 2. SECONDARY PROJECTS GRID (3 COLUMNS / CARDS) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.75rem'
        }}>
          {secondaryProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card"
              style={{
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                {/* Header Badge & Title */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span className="badge badge-highlight">
                    {project.badgeText || project.category}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                    {project.category}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#f8fafc', marginBottom: '0.75rem', lineHeight: '1.3' }}>
                  {project.title}
                </h3>

                <p style={{ fontSize: '0.925rem', color: '#94a3b8', lineHeight: '1.6', marginBottom: '1.25rem' }}>
                  {project.shortDesc}
                </p>

                {/* Problem & Contribution Highlights */}
                <div style={{ background: 'rgba(30, 41, 59, 0.5)', borderRadius: '0.625rem', padding: '0.85rem', marginBottom: '1.25rem', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <div style={{ fontSize: '0.8rem', color: '#38bdf8', fontWeight: '700', marginBottom: '0.2rem' }}>
                    Candidate Contribution:
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: '1.5' }}>
                    {project.myContribution}
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                  {project.techStack.map(tech => (
                    <span key={tech} className="badge" style={{ fontSize: '0.75rem' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ gap: '0.4rem' }}
                >
                  <Github size={15} />
                  <span>GitHub Repo</span>
                </a>

                {/* Hide Live Demo button if liveDemoUrl is null */}
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                    style={{ gap: '0.4rem' }}
                  >
                    <ExternalLink size={15} />
                    <span>Demo</span>
                  </a>
                )}

                <button
                  onClick={() => setSelectedProject(project)}
                  style={{
                    fontSize: '0.85rem',
                    color: '#38bdf8',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.6rem'
                  }}
                >
                  <span>Details</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Expanded Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <style>{`
        @media (min-width: 992px) {
          .featured-left {
            grid-column: span 7 !important;
          }
          .featured-right {
            grid-column: span 5 !important;
          }
        }
      `}</style>
    </section>
  );
}
