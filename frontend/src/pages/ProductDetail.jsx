import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/mockProducts';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';

const ProductDetail = () => {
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
      <section className="product-detail-section">
        <div className="section-content">
          <button onClick={() => navigate(-1)} className="back-button">
            <ArrowLeft size={18} />
            Back
          </button>

          {/* Product Title */}
          <h1 className="product-detail-title">{product.title}</h1>
          
          {/* Pricing with Offer Badge */}
          <div className="product-detail-price-section">
            {product.offerBadge && (
              <span className="product-offer-badge-detail">{product.offerBadge}</span>
            )}
            <div className="product-detail-price-container">
              {product.originalPrice && (
                <span className="product-detail-price-original">₹{product.originalPrice}</span>
              )}
              <span className="product-detail-price">₹{product.price}</span>
            </div>
          </div>

          {/* About This Resource */}
          <div className="product-detail-block">
            <h2 className="product-detail-heading">About This Resource</h2>
            <p className="product-detail-text">{product.detailedDescription}</p>
          </div>

          {/* What You'll Learn */}
          <div className="product-detail-block">
            <h2 className="product-detail-heading">What You'll Learn</h2>
            <ul className="product-detail-list">
              {product.whatYouLearn.map((item, index) => (
                <li key={index} className="product-detail-list-item">
                  <CheckCircle size={20} className="list-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Who This Is For */}
          <div className="product-detail-block">
            <h2 className="product-detail-heading">Who This Is For</h2>
            <p className="product-detail-text">{product.whoThisIsFor}</p>
          </div>

          {/* Delivery Information */}
          <div className="product-detail-block">
            <h2 className="product-detail-heading">Delivery Information</h2>
            <p className="product-detail-text">{product.deliveryInfo}</p>
          </div>

          {/* Buy Now Button */}
          <div className="product-detail-cta">
            <Link 
              to={`/purchase/${product.id}`} 
              className="btn-primary btn-large"
            >
              Buy Now
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
