import { useState } from 'react';
import api from '../utils/api';
import './Enquiry.css';

const Enquiry = () => {
  const [form, setForm] = useState({ name: '', phone: '', serviceType: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.serviceType) {
      setError('Please fill in all required fields.');
      return;
    }
    setStatus('loading');
    try {
      await api.post('/enquiries', form);
      setStatus('success');
      setForm({ name: '', phone: '', serviceType: '', message: '' });
    } catch (err) {
      setStatus('error');
      setError(err.response?.data?.message || 'Failed to send enquiry. Please try again.');
    }
  };

  return (
    <div className="enquiry-page" style={{ paddingTop: 'var(--nav-height)' }}>

      {/* Background particles */}
      <div className="enquiry-bg-particles">
        <div className="eq-particle eq-p1" />
        <div className="eq-particle eq-p2" />
        <div className="eq-particle eq-p3" />
      </div>

      <div className="container">
        <div className="enquiry-wrapper">

          {/* Left Info Panel */}
          <div className="enquiry-info">
            <div className="enquiry-info-content">
              <span className="section-label">Get In Touch</span>
              <h1 className="enquiry-title">Have an Idea? <br /><span className="gradient-text">We Make It Real.</span></h1>
              <p className="enquiry-subtitle">
                Tell us about your project and we'll get back to you with the best solution. 
                Whether it's a web app or an IoT system — we're ready to build it.
              </p>

              <div className="enquiry-features">
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.7 19.79 19.79 0 0 1 1.62 5.06 2 2 0 0 1 3.59 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.91a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 18.18v1.74z"/></svg>
                  </div>
                  <div>
                    <strong>Quick Response</strong>
                    <p>We respond to all enquiries within 24 hours</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="5" r="3"/><path d="M12 8v8M8.5 14l3.5 5 3.5-5"/></svg>
                  </div>
                  <div>
                    <strong>Free Consultation</strong>
                    <p>Initial project discussion at no cost</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon iot-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="5" cy="12" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 12h10"/></svg>
                  </div>
                  <div>
                    <strong>IoT & Software Experts</strong>
                    <p>Specialized teams for each domain</p>
                  </div>
                </div>
              </div>

              {/* Info card */}
              <div className="contact-info-card glass-card">
                <div className="contact-row">
                  <span>📧</span>
                  <span>hello@kodox.com</span>
                </div>
                <div className="contact-row">
                  <span>🌐</span>
                  <span>www.kodox.tech</span>
                </div>
                <div className="contact-row">
                  <span>📍</span>
                  <span>Smart Tech Hub, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="enquiry-form-wrapper">
            <div className="enquiry-form-card glass-card">
              <div className="form-card-header">
                <h2 className="form-card-title">Send Enquiry</h2>
                <p className="form-card-sub">Fill in the details and we'll reach out to you</p>
              </div>

              {status === 'success' ? (
                <div className="success-message">
                  <div className="success-icon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  </div>
                  <h3>Enquiry Sent!</h3>
                  <p>Thank you, <strong>{form.name || 'there'}</strong>! We've received your enquiry and will get back to you within 24 hours.</p>
                  <button className="btn btn-outline" onClick={() => setStatus('idle')} style={{ marginTop: 16 }}>
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="enquiry-form" noValidate>
                  {error && (
                    <div className="form-error">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                      {error}
                    </div>
                  )}

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">
                        Full Name <span className="required">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        className="form-input"
                        placeholder="e.g. John Doe"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="phone">
                        Phone Number <span className="required">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className="form-input"
                        placeholder="e.g. +91 9876543210"
                        value={form.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="serviceType">
                      Service Required <span className="required">*</span>
                    </label>
                    <div className="service-select-wrapper">
                      <select
                        id="serviceType"
                        name="serviceType"
                        className="form-select"
                        value={form.serviceType}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>Select a service...</option>
                        <option value="Web">🌐 Web / Software Development</option>
                        <option value="IoT">📡 IoT Solutions</option>
                        <option value="Both">⚡ Both (Web + IoT)</option>
                      </select>
                      <div className="select-arrow">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                      </div>
                    </div>
                  </div>

                  {/* Visual service picker */}
                  <div className="service-cards-picker">
                    {[
                      { val: 'Web', label: 'Web / Software', icon: '💻', desc: 'Apps & platforms' },
                      { val: 'IoT', label: 'IoT Solutions', icon: '📡', desc: 'Smart devices' },
                      { val: 'Both', label: 'Web + IoT', icon: '⚡', desc: 'Full ecosystem' },
                    ].map(opt => (
                      <button
                        key={opt.val}
                        type="button"
                        className={`service-pick-btn ${form.serviceType === opt.val ? 'active' : ''}`}
                        onClick={() => setForm(prev => ({ ...prev, serviceType: opt.val }))}
                      >
                        <span className="pick-icon">{opt.icon}</span>
                        <strong>{opt.label}</strong>
                        <span className="pick-desc">{opt.desc}</span>
                      </button>
                    ))}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="message">Message (Optional)</label>
                    <textarea
                      id="message"
                      name="message"
                      className="form-textarea"
                      placeholder="Tell us about your project idea, requirements, timeline..."
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary submit-btn"
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="spinner" style={{ width:18, height:18, border:'2px solid rgba(255,255,255,0.2)', borderTopColor:'white' }} />
                        Sending...
                      </>
                    ) : (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                        Send Enquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enquiry;
