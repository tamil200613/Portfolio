import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject line is required';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message content is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  const validationErrors = validate();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setIsSubmitting(true);
  setSubmitError('');
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: '424b3c5b-8c88-4dd3-83dc-c87e5c0d250f',
        from_name: 'Portfolio Website',
        ...formData
      })
    });
    const result = await response.json();
    if (result.success) {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } else {
      setSubmitError('Could not send your message. Please try again or email me directly.');
    }
  } catch (err) {
    setSubmitError('Could not send your message. Please try again or email me directly.');
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <section id="contact" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Mail size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-subtitle">
            Interested in collaborating, discussing opportunities, or connecting with me? Feel free to reach out.
          </p>
        </div>

        {/* Contact Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '2.5rem'
        }}>
          
          {/* Left Column: Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ gridColumn: 'span 12', '@media (min-width: 992px)': { gridColumn: 'span 5' } }}
            className="contact-left-col"
          >
            <div className="glass-card" style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#f8fafc', marginBottom: '1rem' }}>
                  Contact Information
                </h3>
                <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: '1.6', marginBottom: '2rem' }}>
                  I am actively seeking software engineering internships, Python development roles, and AI/ML opportunities. Feel free to contact me directly through email or LinkedIn.
                </p>

                {/* Info Items List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  
                  {/* Email */}
                  <a
                    href="mailto:tamilselvan200613@gmail.com"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem',
                      borderRadius: '0.75rem',
                      background: 'rgba(30, 41, 59, 0.5)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      transition: 'all 0.2s ease'
                    }}
                    className="contact-item-card"
                  >
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '0.625rem',
                      background: 'rgba(6, 182, 212, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#38bdf8',
                      flexShrink: 0
                    }}>
                      <Mail size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' }}>Email Address</div>
                      <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#f8fafc' }}>tamilselvan200613@gmail.com</div>
                    </div>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/tamilselvan-a-636935331"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem',
                      borderRadius: '0.75rem',
                      background: 'rgba(30, 41, 59, 0.5)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      transition: 'all 0.2s ease'
                    }}
                    className="contact-item-card"
                  >
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '0.625rem',
                      background: 'rgba(10, 102, 194, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#0a66c2',
                      flexShrink: 0
                    }}>
                      <Linkedin size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' }}>LinkedIn Profile</div>
                      <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#f8fafc' }}>tamilselvan-a-636935331</div>
                    </div>
                  </a>

                  {/* GitHub */}
                  <a
                    href="https://github.com/tamil200613"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem',
                      borderRadius: '0.75rem',
                      background: 'rgba(30, 41, 59, 0.5)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      transition: 'all 0.2s ease'
                    }}
                    className="contact-item-card"
                  >
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '0.625rem',
                      background: 'rgba(255, 255, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#f8fafc',
                      flexShrink: 0
                    }}>
                      <Github size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' }}>GitHub Profile</div>
                      <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#f8fafc' }}>github.com/tamil200613</div>
                    </div>
                  </a>

                  {/* Phone */}
                  <a
                    href="tel:+919342371751"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem',
                      borderRadius: '0.75rem',
                      background: 'rgba(30, 41, 59, 0.5)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      transition: 'all 0.2s ease'
                    }}
                    className="contact-item-card"
                  >
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '0.625rem',
                      background: 'rgba(16, 185, 129, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#10b981',
                      flexShrink: 0
                    }}>
                      <Phone size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' }}>Phone Contact</div>
                      <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#f8fafc' }}>+91 9342371751</div>
                    </div>
                  </a>

                </div>
              </div>

              <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '0.85rem', color: '#64748b' }}>
                Location: SRM Institute of Science and Technology, Ramapuram, Chennai, Tamil Nadu, India.
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ gridColumn: 'span 12', '@media (min-width: 992px)': { gridColumn: 'span 7' } }}
            className="contact-right-col"
          >
            <div className="glass-card" style={{ padding: '2.25rem' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#f8fafc', marginBottom: '0.5rem' }}>
                Send a Message
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: '1.75rem' }}>
                Fill out the form below and I will respond to your message promptly.
              </p>

              {isSubmitted ? (
                <div style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  borderRadius: '1rem',
                  padding: '2.5rem 1.5rem',
                  textAlign: 'center'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'rgba(16, 185, 129, 0.2)',
                    color: '#10b981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem auto'
                  }}>
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 style={{ fontSize: '1.35rem', fontWeight: '700', color: '#f8fafc', marginBottom: '0.5rem' }}>
                    Message Sent Successfully!
                  </h4>
                  <p style={{ fontSize: '0.95rem', color: '#cbd5e1', marginBottom: '1.5rem' }}>
                    Thank you for getting in touch. I have received your message and will reply shortly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="btn btn-secondary btn-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  
                  {/* Name & Email Row */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
                    <div>
                      <label htmlFor="name" style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#e2e8f0', marginBottom: '0.4rem' }}>
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Jane Smith"
                        style={{
                          width: '100%',
                          padding: '0.75rem 1rem',
                          borderRadius: '0.625rem',
                          background: 'rgba(15, 23, 42, 0.8)',
                          border: errors.name ? '1px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.12)',
                          color: '#f8fafc',
                          fontSize: '0.925rem',
                          outline: 'none',
                          transition: 'border-color 0.2s'
                        }}
                      />
                      {errors.name && (
                        <div style={{ fontSize: '0.775rem', color: '#ef4444', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <AlertCircle size={12} /> {errors.name}
                        </div>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#e2e8f0', marginBottom: '0.4rem' }}>
                        Your Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. recruiter@company.com"
                        style={{
                          width: '100%',
                          padding: '0.75rem 1rem',
                          borderRadius: '0.625rem',
                          background: 'rgba(15, 23, 42, 0.8)',
                          border: errors.email ? '1px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.12)',
                          color: '#f8fafc',
                          fontSize: '0.925rem',
                          outline: 'none',
                          transition: 'border-color 0.2s'
                        }}
                      />
                      {errors.email && (
                        <div style={{ fontSize: '0.775rem', color: '#ef4444', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <AlertCircle size={12} /> {errors.email}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#e2e8f0', marginBottom: '0.4rem' }}>
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Python Developer Internship Inquiry"
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        borderRadius: '0.625rem',
                        background: 'rgba(15, 23, 42, 0.8)',
                        border: errors.subject ? '1px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.12)',
                        color: '#f8fafc',
                        fontSize: '0.925rem',
                        outline: 'none',
                        transition: 'border-color 0.2s'
                      }}
                    />
                    {errors.subject && (
                      <div style={{ fontSize: '0.775rem', color: '#ef4444', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <AlertCircle size={12} /> {errors.subject}
                      </div>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#e2e8f0', marginBottom: '0.4rem' }}>
                      Message Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please write your message or job opportunity details here..."
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        borderRadius: '0.625rem',
                        background: 'rgba(15, 23, 42, 0.8)',
                        border: errors.message ? '1px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.12)',
                        color: '#f8fafc',
                        fontSize: '0.925rem',
                        outline: 'none',
                        resize: 'vertical',
                        transition: 'border-color 0.2s'
                      }}
                    />
                    {errors.message && (
                      <div style={{ fontSize: '0.775rem', color: '#ef4444', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <AlertCircle size={12} /> {errors.message}
                      </div>
                    )}
                  </div>
{submitError && (
  <div style={{ fontSize: '0.85rem', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
    <AlertCircle size={14} /> {submitError}
  </div>
)}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center', padding: '0.85rem' }}
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send size={18} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                </form>
              )}
            </div>
          </motion.div>

        </div>

      </div>

      <style>{`
        .contact-item-card:hover {
          background: rgba(30, 41, 59, 0.85) !important;
          border-color: rgba(56, 189, 248, 0.3) !important;
        }
        @media (min-width: 992px) {
          .contact-left-col {
            grid-column: span 5 !important;
          }
          .contact-right-col {
            grid-column: span 7 !important;
          }
        }
      `}</style>
    </section>
  );
}
