import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';

const Home = () => {
  const features = [
    "Beginner Friendly",
    "Structured Notes",
    "Practical Examples",
    "Clean Formatting",
    "Focused Learning Approach"
  ];

  const steps = [
    { number: "01", text: "Browse the resource" },
    { number: "02", text: "Complete payment" },
    { number: "03", text: "Submit payment confirmation" },
    { number: "04", text: "Receive PDF via email" }
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Structured Digital Learning, Simplified.
          </h1>
          <p className="hero-subtitle">
            High-quality educational PDFs designed for focused learners.
          </p>
          <div className="hero-buttons">
            <Link to="/store" className="btn-primary">
              Explore Resources
              <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="about-preview-section">
        <div className="section-content">
          <h2 className="section-title">About Zytrix</h2>
          <p className="section-text">
            Zytrix provides structured, easy-to-understand digital study materials designed to simplify complex topics. Our goal is clarity, structure, and practical learning.
          </p>
        </div>
      </section>

      {/* Why Choose Zytrix Section */}
      <section className="features-section">
        <div className="section-content">
          <h2 className="section-title">Why Choose Zytrix</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <CheckCircle className="feature-icon" size={24} />
                <p className="feature-text">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="section-content">
          <h2 className="section-title">How It Works</h2>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <div key={index} className="step-card">
                <div className="step-number">{step.number}</div>
                <p className="step-text">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to start learning?</h2>
          <Link to="/store" className="btn-primary">
            View Store
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="reviews-section">
        <div className="section-content">
          <h2 className="section-title">Customer Reviews</h2>
          
          <div className="reviews-rating">
            <p className="rating-text">Rated 4.9</p>
            <div className="rating-stars">
              <Star size={24} fill="#00FFD1" color="#00FFD1" />
              <Star size={24} fill="#00FFD1" color="#00FFD1" />
              <Star size={24} fill="#00FFD1" color="#00FFD1" />
              <Star size={24} fill="#00FFD1" color="#00FFD1" />
              <Star size={24} fill="rgba(0, 255, 209, 0.5)" color="#00FFD1" />
            </div>
            <p className="rating-subtitle">by our customers</p>
          </div>

          <div className="reviews-grid">
            <div className="review-card">
              <p className="review-text">"Excellent PDF, very helpful!"</p>
              <p className="review-author">— A. S.</p>
            </div>

            <div className="review-card">
              <p className="review-text">"Easy to understand and apply. Highly recommend."</p>
              <p className="review-author">— R. K.</p>
            </div>

            <div className="review-card">
              <p className="review-text">"Clear explanations with charts. Worth the price!"</p>
              <p className="review-author">— M. P.</p>
            </div>

            <div className="review-card">
              <p className="review-text">"Fast delivery and professional content."</p>
              <p className="review-author">— S. T.</p>
            </div>

            <div className="review-card">
              <p className="review-text">"Really improved my trading skills."</p>
              <p className="review-author">— L. V.</p>
            </div>

            <div className="review-card">
              <p className="review-text">"Perfect for beginners and intermediates."</p>
              <p className="review-author">— K. J.</p>
            </div>

            <div className="review-card">
              <p className="review-text">"Great visual examples, learning made easy."</p>
              <p className="review-author">— P. R.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
