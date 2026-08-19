import React from 'react';
import { Download, ArrowRight, Terminal, Cpu, Sparkles, Code, CheckCircle2 } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import { motion } from 'framer-motion';

export default function Hero() {
  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="section" style={{ paddingTop: '8.5rem', paddingBottom: '4rem', overflow: 'hidden' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '2.5rem',
          alignItems: 'center'
        }}>
          
          {/* Left Column: Text & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ gridColumn: 'span 12', '@media (min-width: 992px)': { gridColumn: 'span 7' } }}
            className="hero-text-col"
          >
            {/* Status Pill */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.4rem 0.9rem',
              borderRadius: '9999px',
              background: 'rgba(6, 182, 212, 0.08)',
              border: '1px solid rgba(6, 182, 212, 0.25)',
              marginBottom: '1.5rem'
            }}>
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#10b981',
                boxShadow: '0 0 8px #10b981',
                display: 'inline-block'
              }} />
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#38bdf8', letterSpacing: '0.02em' }}>
                Open for Internships & Software Roles
              </span>
            </div>

            {/* Greeting & Name */}
            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
              fontWeight: '800',
              lineHeight: '1.1',
              letterSpacing: '-0.03em',
              marginBottom: '1rem'
            }}>
              Hi, I'm <span className="text-gradient">Tamilselvan A</span>
            </h1>

            {/* Headline */}
            <h2 style={{
              fontSize: 'clamp(1.15rem, 2.5vw, 1.5rem)',
              fontWeight: '600',
              color: '#e2e8f0',
              marginBottom: '1.5rem',
              lineHeight: '1.4'
            }}>
              Computer Science & Engineering Student | Python Developer | AI/ML Enthusiast
            </h2>

            {/* Paragraph */}
            <p style={{
              fontSize: '1.05rem',
              color: '#94a3b8',
              lineHeight: '1.7',
              marginBottom: '2rem',
              maxWidth: '620px'
            }}>
              Computer Science and Engineering student focused on building practical software applications using Python, AI/ML, NLP, computer vision, and web technologies. Passionate about solving real-world problems through intelligent and user-focused solutions.
            </p>

            {/* CTA Buttons Grid */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              alignItems: 'center',
              marginBottom: '2.5rem'
            }}>
              <a
                href="#projects"
                onClick={handleScrollToProjects}
                className="btn btn-primary"
              >
                <span>View My Projects</span>
                <ArrowRight size={18} />
              </a>

              <a
                href="/resume/Tamilselvan_A_Resume.pdf"
                download="Tamilselvan_A_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </a>

              <div style={{ display: 'flex', gap: '0.75rem', marginLeft: '0.25rem' }}>
                <a
                  href="https://github.com/tamil200613"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="btn btn-outline"
                  style={{ padding: '0.8rem', borderRadius: '0.75rem' }}
                >
                  <Github size={20} />
                </a>

                <a
                  href="https://www.linkedin.com/in/tamilselvan-a-636935331"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="btn btn-outline"
                  style={{ padding: '0.8rem', borderRadius: '0.75rem' }}
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            {/* Quick Tech Badges */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              flexWrap: 'wrap',
              paddingTop: '1rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <span style={{ fontSize: '0.825rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Core Focus:
              </span>
              {['Python', 'Flask', 'AI/ML', 'NLP', 'Computer Vision', 'React', 'MySQL'].map((tech) => (
                <span key={tech} className="badge badge-highlight" style={{ fontSize: '0.8rem' }}>
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Abstract Developer & AI Terminal Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ gridColumn: 'span 12', '@media (min-width: 992px)': { gridColumn: 'span 5' } }}
            className="hero-visual-col"
          >
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '480px',
              margin: '0 auto'
            }}>
              {/* Decorative Glow Circle */}
              <div style={{
                position: 'absolute',
                top: '-10%',
                left: '-10%',
                width: '120%',
                height: '120%',
                background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, rgba(99, 102, 241, 0.05) 50%, transparent 70%)',
                filter: 'blur(30px)',
                zIndex: 0
              }} />

              {/* Developer Terminal Glass Card */}
              <div className="glass-card" style={{
                borderRadius: '1.25rem',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(6, 182, 212, 0.15)',
                zIndex: 1,
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* Terminal Header */}
                <div style={{
                  background: 'rgba(15, 23, 42, 0.9)',
                  padding: '0.85rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
                }}>
                  <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                    <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#ef4444' }} />
                    <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#eab308' }} />
                    <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#22c55e' }} />
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.8rem',
                    color: '#94a3b8',
                    fontFamily: 'var(--font-mono)'
                  }}>
                    <Terminal size={14} color="#38bdf8" />
                    <span>developer_profile.py</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#10b981', fontFamily: 'var(--font-mono)', fontWeight: '600' }}>
                    ACTIVE
                  </div>
                </div>

                {/* Terminal Code Body */}
                <div style={{
                  padding: '1.25rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  lineHeight: '1.7',
                  color: '#e2e8f0'
                }}>
                  <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>
                    # Candidate Profile Definition
                  </p>
                  <p><span style={{ color: '#f43f5e' }}>class</span> <span style={{ color: '#38bdf8' }}>Developer</span>:</p>
                  <div style={{ paddingLeft: '1.25rem' }}>
                    <p style={{ color: '#a855f7' }}>def __init__(self):</p>
                    <div style={{ paddingLeft: '1.25rem' }}>
                      <p><span style={{ color: '#e2e8f0' }}>self.name</span> = <span style={{ color: '#10b981' }}>"Tamilselvan A"</span></p>
                      <p><span style={{ color: '#e2e8f0' }}>self.education</span> = <span style={{ color: '#10b981' }}>"B.Tech CSE (3rd Year)"</span></p>
                      <p><span style={{ color: '#e2e8f0' }}>self.cgpa</span> = <span style={{ color: '#f59e0b' }}>8.01</span></p>
                      <p><span style={{ color: '#e2e8f0' }}>self.stack</span> = [<span style={{ color: '#10b981' }}>"Python"</span>, <span style={{ color: '#10b981' }}>"Flask"</span>, <span style={{ color: '#10b981' }}>"AI/ML"</span>, <span style={{ color: '#10b981' }}>"React"</span>]</p>
                      <p><span style={{ color: '#e2e8f0' }}>self.aiml_focus</span> = [<span style={{ color: '#10b981' }}>"NLP"</span>, <span style={{ color: '#10b981' }}>"Computer Vision"</span>]</p>
                    </div>
                    <p style={{ color: '#a855f7', marginTop: '0.5rem' }}>def get_objective(self):</p>
                    <div style={{ paddingLeft: '1.25rem' }}>
                      <p><span style={{ color: '#f43f5e' }}>return</span> <span style={{ color: '#10b981' }}>"Build high-performance AI & software solutions"</span></p>
                    </div>
                  </div>

                  {/* Output Simulation Pill */}
                  <div style={{
                    marginTop: '1.25rem',
                    padding: '0.75rem 1rem',
                    background: 'rgba(6, 182, 212, 0.08)',
                    borderRadius: '0.5rem',
                    border: '1px solid rgba(6, 182, 212, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem'
                  }}>
                    <CheckCircle2 size={16} color="#10b981" />
                    <span style={{ fontSize: '0.8rem', color: '#38bdf8', fontWeight: '500' }}>
                      Status: Ready for technical evaluation
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Floating Stat Mini Badge */}
              <div className="glass-card" style={{
                position: 'absolute',
                bottom: '-20px',
                right: '-15px',
                padding: '0.75rem 1.1rem',
                borderRadius: '0.75rem',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                background: 'rgba(15, 23, 42, 0.95)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
                zIndex: 2
              }}>
                <div style={{
                  padding: '0.5rem',
                  borderRadius: '0.5rem',
                  background: 'rgba(6, 182, 212, 0.15)',
                  color: '#38bdf8'
                }}>
                  <Cpu size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '500' }}>Primary Stack</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#f8fafc' }}>Python & AI/ML</div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .hero-text-col {
            grid-column: span 7 !important;
          }
          .hero-visual-col {
            grid-column: span 5 !important;
          }
        }
      `}</style>
    </section>
  );
}
