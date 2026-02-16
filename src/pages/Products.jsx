import React, { useState } from 'react';
import './Products.css';

const Products = ({ addToCart, products: allProducts }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(allProducts.map(p => p.category))];

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="products-page">
      <div className="products-hero">
        <div className="container">
          <h1 className="fade-in-up">Our Products</h1>
          <p className="fade-in-up">Premium quality halal chicken, freshly delivered</p>
        </div>
      </div>

      <div className="container">
        <div className="products-controls">
          <div className="search-bar">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button className="clear-btn" onClick={() => setSearchTerm('')}>
                ×
              </button>
            )}
          </div>

          <div className="category-filter">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="products-count">
          Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="no-products">
            <div className="no-products-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your search or filter to find what you're looking for</p>
            <button className="btn btn-primary" onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
            }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="product-card fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  {!product.inStock && (
                    <div className="out-of-stock-badge">Out of Stock</div>
                  )}
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-footer">
                    <p className="product-price">
                      Rs. {product.price} <span>{product.unit}</span>
                    </p>
                    <button
                      className="btn btn-primary"
                      onClick={() => addToCart(product)}
                      disabled={!product.inStock}
                    >
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="quality-assurance">
        <div className="container">
          <div className="assurance-grid">
            <div className="assurance-item">
              <div className="assurance-icon">🏆</div>
              <h3>Premium Quality</h3>
              <p>Only the finest chicken, hand-selected</p>
            </div>
            <div className="assurance-item">
              <div className="assurance-icon">✅</div>
              <h3>100% Halal</h3>
              <p>Certified halal from trusted sources</p>
            </div>
            <div className="assurance-item">
              <div className="assurance-icon">❄️</div>
              <h3>Fresh Daily</h3>
              <p>Delivered fresh within 24 hours</p>
            </div>
            <div className="assurance-item">
              <div className="assurance-icon">🛡️</div>
              <h3>Quality Guaranteed</h3>
              <p>100% satisfaction or money back</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
