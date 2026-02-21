import React, { useState } from 'react';
import { Mail, Instagram, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="page-container">
      <section className="contact-section">
        <div className="section-content">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">
            Have questions? We'd love to hear from you.
          </p>

          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info">
              <h2 className="contact-heading">Get In Touch</h2>
              
              <div className="contact-item">
                <Mail className="contact-icon" size={24} />
                <div>
                  <h3 className="contact-item-title">Email</h3>
                  <a href="mailto:contact@zytrixlearning.com" className="contact-link">
                    contact@zytrixlearning.com
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <Instagram className="contact-icon" size={24} />
                <div>
                  <h3 className="contact-item-title">Instagram</h3>
                  <a 
                    href="https://instagram.com/zytrix" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    @zytrix
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container">
              <h2 className="contact-heading">Send a Message</h2>
              
              {submitted ? (
                <div className="form-success">
                  <p className="success-text">✓ Message sent successfully! We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="form-textarea"
                      placeholder="Your message..."
                    />
                  </div>

                  <button type="submit" className="btn-primary">
                    Send Message
                    <Send size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
