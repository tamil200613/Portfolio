import React from 'react';
import { ExternalLink, GitBranch, Star, FolderGit2, Code2, ArrowUpRight } from 'lucide-react';
import { Github } from './SocialIcons';
import { motion } from 'framer-motion';

const githubRepos = [
  {
    name: "AI-RESUME-ANALYSIS-AND-JOB-RECOMMENDATION",
    url: "https://github.com/tamil200613/AI-RESUME-ANALYSIS-AND-JOB-RECOMMENDATION.git",
    description: "AI-powered recruitment support platform analyzing resumes using NLP, evaluating ATS compatibility, identifying skill gaps, and recommending jobs.",
    language: "Python",
    tech: "Flask • NLP • Scikit-learn"
  },
  {
    name: "AI-POWERED-LEARNING",
    url: "https://github.com/tamil200613/AI-POWERED-LEARNING.git",
    description: "Intelligent learning platform designed to provide personalized study support and adaptive content recommendations using machine learning.",
    language: "Python",
    tech: "Scikit-learn • Flask"
  },
  {
    name: "Emotion_model",
    url: "https://github.com/tamil200613/Emotion_model",
    description: "Computer vision application detecting faces in real-time camera feeds and classifying expressions into emotion categories using CNNs.",
    language: "Python",
    tech: "TensorFlow • Keras • OpenCV"
  }
];

export default function GitHubSection() {
  return (
    <section id="github" className="section" style={{ background: 'rgba(15, 23, 42, 0.4)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Github size={14} />
            <span>Code Repositories</span>
          </div>
          <h2 className="section-title">Explore My GitHub Projects</h2>
          <p className="section-subtitle">
            Open-source repositories, source code implementations, and project commit history on GitHub.
          </p>
        </div>

        {/* Profile Spotlight Box */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="glass-card"
          style={{
            padding: '2rem',
            marginBottom: '2.5rem',
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.85))',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: '#040914',
              border: '2px solid #38bdf8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#38bdf8',
              boxShadow: '0 0 20px rgba(56, 189, 248, 0.3)'
            }}>
              <Github size={32} />
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                GitHub Profile
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#f8fafc' }}>
                @tamil200613
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
                Python Developer • AI/ML Enthusiast • Computer Science Student
              </p>
            </div>
          </div>

          <a
            href="https://github.com/tamil200613"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <Github size={18} />
            <span>Visit GitHub Profile</span>
            <ArrowUpRight size={16} />
          </a>
        </motion.div>

        {/* Repository Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {githubRepos.map((repo, idx) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card"
              style={{
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#38bdf8' }}>
                    <FolderGit2 size={18} />
                    <span style={{ fontSize: '0.8rem', fontWeight: '700', fontFamily: 'var(--font-mono)' }}>Public Repo</span>
                  </div>
                  <span className="badge badge-highlight" style={{ fontSize: '0.75rem' }}>
                    {repo.language}
                  </span>
                </div>

                <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f8fafc', marginBottom: '0.5rem', wordBreak: 'break-word' }}>
                  {repo.name}
                </h4>

                <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: '1.6', marginBottom: '1rem' }}>
                  {repo.description}
                </p>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                <span style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: '500' }}>
                  {repo.tech}
                </span>

                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ gap: '0.35rem', fontSize: '0.8rem', padding: '0.4rem 0.75rem' }}
                >
                  <span>Code</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
