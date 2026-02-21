import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/mockProducts';
import { ArrowLeft, ExternalLink, CheckCircle } from 'lucide-react';

const Purchase = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="page-container">
        <div className="section-content">
          <h1 className="page-title">Product Not Found</h1>
          <Link to="/store" className="btn-secondary">
            <ArrowLeft size={18} />
            Back to Store
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <section className="purchase-section">
        <div className="section-content">
          <button onClick={() => navigate(-1)} className="back-button">
            <ArrowLeft size={18} />
            Back
          </button>

          <h1 className="page-title">How To Purchase</h1>
          <p className="page-subtitle">Complete your purchase for: {product.title}</p>

          {/* QR Code Section */}
          <div className="purchase-card">
            <h2 className="purchase-heading">Payment QR Code</h2>
            <div className="qr-code-container">
              <img 
                src="https://customer-assets.emergentagent.com/job_zytrix-resources/artifacts/3t9kv11a_Picsart_26-02-21_22-01-58-379.jpg" 
                alt="Payment QR Code"
                className="qr-code-image"
              />
            </div>
            <p className="qr-instruction">Scan the QR code and complete payment of ₹{product.price}</p>
            <p className="qr-after-payment">After payment, take a screenshot and fill the order form below.</p>
          </div>

          {/* Delivery Information */}
          <div className="delivery-info-card">
            <p className="delivery-time">Digital PDF will be delivered within 2–6 hours on your email.</p>
            <p className="digital-product-note">This is a digital product. No physical shipping.</p>
          </div>

          {/* Steps Section */}
          <div className="purchase-card">
            <h2 className="purchase-heading">Purchase Steps</h2>
            <div className="purchase-steps">
              <div className="purchase-step">
                <div className="step-icon">
                  <CheckCircle size={24} />
                </div>
                <div className="step-content">
                  <h3 className="step-title">Step 1</h3>
                  <p className="step-description">Scan QR and complete payment</p>
                </div>
              </div>

              <div className="purchase-step">
                <div className="step-icon">
                  <CheckCircle size={24} />
                </div>
                <div className="step-content">
                  <h3 className="step-title">Step 2</h3>
                  <p className="step-description">Take screenshot of payment confirmation</p>
                </div>
              </div>

              <div className="purchase-step">
                <div className="step-icon">
                  <CheckCircle size={24} />
                </div>
                <div className="step-content">
                  <h3 className="step-title">Step 3</h3>
                  <p className="step-description">Click the Fill Order Form button below</p>
                </div>
              </div>

              <div className="purchase-step">
                <div className="step-icon">
                  <CheckCircle size={24} />
                </div>
                <div className="step-content">
                  <h3 className="step-title">Step 4</h3>
                  <p className="step-description">Enter your details and upload payment screenshot</p>
                </div>
              </div>

              <div className="purchase-step">
                <div className="step-icon">
                  <CheckCircle size={24} />
                </div>
                <div className="step-content">
                  <h3 className="step-title">Step 5</h3>
                  <p className="step-description">Receive your PDF via email within 2–6 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Form Button */}
          <div className="purchase-cta">
            <a 
              href="https://forms.gle/6G1Ub6R71Pcbr4Yr9" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary btn-large"
            >
              Fill Order Form After Payment
              <ExternalLink size={20} />
            </a>
          </div>

          {/* Important Note */}
          <div className="purchase-note">
            <p className="note-text">⚠️ Please ensure correct email address is entered in the form.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Purchase;
