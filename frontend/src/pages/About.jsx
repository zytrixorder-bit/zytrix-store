import React from 'react';
import { CheckCircle } from 'lucide-react';

const About = () => {
  const values = [
    "Clarity",
    "Structure",
    "Practical Learning",
    "Honest Education"
  ];

  return (
    <div className="page-container">
      <section className="about-section">
        <div className="section-content">
          <h1 className="page-title">About Zytrix</h1>

          <div className="about-content">
            <div className="about-block">
              <p className="about-text">
                Zytrix is a digital learning platform built to provide structured and easy-to-understand educational resources. Our mission is to simplify complex topics and provide clarity through organized notes and practical examples.
              </p>
            </div>

            <div className="about-block">
              <p className="about-text">
                We believe that quality education should be accessible, clear, and focused. Every resource we create is designed with the learner in mind—breaking down complicated concepts into digestible, structured content that makes learning efficient and effective.
              </p>
            </div>

            <div className="about-block">
              <h2 className="about-heading">Our Values</h2>
              <div className="values-grid">
                {values.map((value, index) => (
                  <div key={index} className="value-card">
                    <CheckCircle className="value-icon" size={24} />
                    <p className="value-text">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-block">
              <p className="about-text">
                Our approach is simple: we focus on creating content that is beginner-friendly, well-structured, and practical. Whether you're starting from scratch or looking to strengthen your fundamentals, Zytrix provides the clarity you need to succeed.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
