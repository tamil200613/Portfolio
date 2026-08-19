import React from 'react';
import { X, Download, FileText, ExternalLink, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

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
            maxWidth: '850px',
            width: '100%',
            height: '85vh',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: '1.25rem',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            background: 'rgba(11, 17, 30, 0.98)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(6, 182, 212, 0.2)',
            padding: 0,
            overflow: 'hidden'
          }}
        >
          {/* Modal Header */}
          <div style={{
            padding: '1.25rem 1.75rem',
            background: 'rgba(15, 23, 42, 0.95)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '0.5rem',
                background: 'rgba(56, 189, 248, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#38bdf8'
              }}>
                <FileText size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#f8fafc' }}>
                  Tamilselvan_A_Resume.pdf
                </h3>
                <span style={{ fontSize: '0.75rem', color: '#38bdf8', fontWeight: '600' }}>
                  Official Candidate Resume Document
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <a
                href="/resume/Tamilselvan_A_Resume.pdf"
                download="Tamilselvan_A_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <Download size={16} />
                <span>Download PDF</span>
              </a>

              <button
                onClick={onClose}
                style={{
                  padding: '0.5rem',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: '#f8fafc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Modal Preview Area */}
          <div style={{ flex: 1, background: '#090d16', padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <iframe
              src="/resume/Tamilselvan_A_Resume.pdf"
              title="Tamilselvan A Resume Preview"
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                borderRadius: '0.5rem',
                background: '#ffffff'
              }}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
