import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/mockProducts';
import { ArrowRight } from 'lucide-react';

const Store = () => {
  return (
    <div className="page-container">
      <section className="store-section">
        <div className="section-content">
          <h1 className="page-title">Our Resources</h1>
          <p className="page-subtitle">
            Browse our collection of structured educational PDFs designed for effective learning.
          </p>

          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                {product.offerBadge && (
                  <div className="offer-badge">{product.offerBadge}</div>
                )}
                <div className="product-card-content">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-description">{product.shortDescription}</p>
                  <div className="product-footer">
                    <div className="product-price-container">
                      {product.originalPrice && (
                        <span className="product-price-original">₹{product.originalPrice}</span>
                      )}
                      <span className="product-price">₹{product.price}</span>
                    </div>
                    <Link 
                      to={`/product/${product.id}`} 
                      className="btn-view-details"
                    >
                      View Details
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Store;
