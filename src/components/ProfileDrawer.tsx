import { useState, useRef, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import './ProfileDrawer.css';

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProfileDrawer = ({ isOpen, onClose }: ProfileDrawerProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setSending(true);
    setError('');

    try {
      await emailjs.sendForm(
        'service_dw7hldo',
        'template_tzcuwza',
        formRef.current,
        '-xOGmpLHOxg7BTAqD'
      );
      setSent(true);
      formRef.current.reset();
      setTimeout(() => setSent(false), 4000);
    } catch {
      setError('Failed to send. Please try directly at jithinbtofficial@gmail.com');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div
        className={`drawer-overlay ${isOpen ? 'active' : ''}`}
        onClick={onClose}
      />
      <aside className={`profile-drawer ${isOpen ? 'open' : ''}`}>
        <button className="drawer-close" onClick={onClose} aria-label="Close profile">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Profile Info */}
        <div className="drawer-profile">
          <div className="drawer-avatar">
            <div className="avatar-placeholder">
              <span>JT</span>
            </div>
          </div>
          <h2 className="drawer-name">Jithin B Thomas</h2>
          <p className="drawer-role">Software Engineer</p>
          <p className="drawer-location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Kerala, India
          </p>
        </div>

        {/* Contact Info */}
        <div className="drawer-section">
          <h3 className="drawer-section-title">Contact</h3>
          <div className="contact-links">
            <a href="tel:+916238779273" className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>+91 6238779273</span>
            </a>
            <a href="mailto:jithinbtofficial@gmail.com" className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>jithinbtofficial@gmail.com</span>
            </a>
            <a href="https://linkedin.com/in/jithinbthomas" target="_blank" rel="noopener noreferrer" className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Mail Form */}
        <div className="drawer-section">
          <h3 className="drawer-section-title">Send a message</h3>
          <form ref={formRef} onSubmit={handleSubmit} className="mail-form">
            <div className="form-group">
              <input
                type="text"
                name="from_name"
                placeholder="Your name"
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="reply_to"
                placeholder="Your email"
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your message..."
                required
                rows={4}
                className="form-textarea"
              />
            </div>
            <button
              type="submit"
              className={`form-submit ${sent ? 'sent' : ''}`}
              disabled={sending}
            >
              {sending ? (
                <span className="submit-loading">
                  <span className="dot-pulse" />
                  Sending...
                </span>
              ) : sent ? (
                <span className="submit-success">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Sent!
                </span>
              ) : (
                <span className="submit-default">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  Send Message
                </span>
              )}
            </button>
            {error && <p className="form-error">{error}</p>}
          </form>
        </div>
      </aside>
    </>
  );
};

export default ProfileDrawer;
