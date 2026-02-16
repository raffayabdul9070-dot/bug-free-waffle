import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = ({ addToCart, products, featuredProductIds, news, offers }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=1920&h=800&fit=crop',
      title: '100% Halal Fresh Chicken',
      subtitle: 'Farm to Your Doorstep',
      description: 'Premium quality, delivered fresh daily'
    },
    {
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=1920&h=800&fit=crop',
      title: 'Freshness Guaranteed',
      subtitle: 'Quality You Can Trust',
      description: 'Hand-selected cuts, expertly prepared'
    },
    {
      image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=1920&h=800&fit=crop',
      title: 'Premium Cuts',
      subtitle: 'Restaurant Quality at Home',
      description: 'Experience the difference of quality'
    }
  ];

  const featuredProducts = products.filter(p => featuredProductIds.includes(p.id));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="home">
      {/* Hero Slider */}
      <section className="hero-slider">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="hero-overlay"></div>
            <div className="container">
              <div className="hero-content fade-in-up">
                <h1>{slide.title}</h1>
                <h2>{slide.subtitle}</h2>
                <p>{slide.description}</p>
                <div className="hero-buttons">
                  <Link to="/products" className="btn btn-primary">
                    Shop Now
                  </Link>
                  <Link to="/about" className="btn btn-outline">
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <button className="slider-btn prev" onClick={prevSlide}>
          ‹
        </button>
        <button className="slider-btn next" onClick={nextSlide}>
          ›
        </button>
        
        <div className="slider-dots">
          {heroSlides.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            ></span>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card fade-in-up">
              <div className="feature-icon">✅</div>
              <h3>100% Halal</h3>
              <p>Certified halal meat from trusted sources</p>
            </div>
            <div className="feature-card fade-in-up">
              <div className="feature-icon">❄️</div>
              <h3>Always Fresh</h3>
              <p>Daily farm-fresh delivery guaranteed</p>
            </div>
            <div className="feature-card fade-in-up">
              <div className="feature-icon">⚡</div>
              <h3>Fast Delivery</h3>
              <p>Same-day delivery in Rawalpindi</p>
            </div>
            <div className="feature-card fade-in-up">
              <div className="feature-icon">💯</div>
              <h3>Premium Quality</h3>
              <p>Hand-selected cuts, expertly prepared</p>
            </div>
          </div>
        </div>
      </section>

      {/* Freshness Section */}
      <section className="freshness-section">
        <div className="container">
          <div className="freshness-content">
            <div className="freshness-image slide-in-left">
              <img
                src="https://images.unsplash.com/photo-1548777123-e216912df7d8?w=600&h=600&fit=crop"
                alt="Fresh Farm"
              />
              <div className="fresh-badge">
                <span className="badge-icon">🌿</span>
                <span className="badge-text">Farm Fresh</span>
              </div>
            </div>
            <div className="freshness-text slide-in-right">
              <h2>Freshness at Your Doorstep</h2>
              <p className="lead">
                From our farm to your table in hours, not days. Experience the difference 
                that true freshness makes.
              </p>
              <ul className="freshness-list">
                <li>
                  <span className="check">✓</span>
                  <span>Delivered within 24 hours of processing</span>
                </li>
                <li>
                  <span className="check">✓</span>
                  <span>Temperature-controlled transportation</span>
                </li>
                <li>
                  <span className="check">✓</span>
                  <span>Hygienically packed and sealed</span>
                </li>
                <li>
                  <span className="check">✓</span>
                  <span>100% quality assurance</span>
                </li>
              </ul>
              <Link to="/about" className="btn btn-secondary">
                Learn About Our Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <div className="section-title">
            <h2>Featured Products</h2>
            <p>Our most popular and loved items</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="product-card fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {index === 0 && <span className="product-badge">Popular</span>}
                {index === 1 && <span className="product-badge">Best Seller</span>}
                {index === 2 && <span className="product-badge">Special</span>}
                {index === 3 && <span className="product-badge">Fresh</span>}
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-price">
                    Rs. {product.price} <span>{product.unit}</span>
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/products" className="btn btn-outline">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="offers-section">
        <div className="container">
          <div className="section-title">
            <h2>Special Offers & Deals</h2>
            <p>Don't miss out on our amazing deals</p>
          </div>
          <div className="offers-grid">
            {offers.map((offer, index) => (
              <div
                key={offer.id}
                className="offer-card fade-in-up"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  background: `linear-gradient(135deg, ${offer.color}22, ${offer.color}11)`
                }}
              >
                <div className="offer-icon" style={{ color: offer.color }}>
                  {offer.icon}
                </div>
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portion Deals - Sliding Section */}
      <section className="portion-deals-section">
        <div className="container">
          <div className="section-title">
            <h2>Choose Your Portion</h2>
            <p>Perfect portions for every need</p>
          </div>
          <div className="portion-slider-wrapper">
            <div className="portion-slider">
              <div className="portion-card fade-in-up">
                <div className="portion-badge">Best Seller</div>
                <div className="portion-image">
                  <img src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=400&fit=crop" alt="Family Portion" />
                </div>
                <h3>Family Portion</h3>
                <p className="portion-size">2-3 kg</p>
                <p className="portion-desc">Perfect for 4-6 people</p>
                <div className="portion-price">
                  <span className="price">Rs. 1,800</span>
                  <span className="original-price">Rs. 2,100</span>
                </div>
                <div className="portion-savings">Save Rs. 300</div>
                <Link to="/products" className="btn btn-primary">Order Now</Link>
              </div>

              <div className="portion-card fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="portion-badge hot-deal">Hot Deal 🔥</div>
                <div className="portion-image">
                  <img src="https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=400&fit=crop" alt="Party Pack" />
                </div>
                <h3>Party Pack</h3>
                <p className="portion-size">5 kg</p>
                <p className="portion-desc">Perfect for gatherings</p>
                <div className="portion-price">
                  <span className="price">Rs. 3,200</span>
                  <span className="original-price">Rs. 3,750</span>
                </div>
                <div className="portion-savings">Save Rs. 550</div>
                <Link to="/products" className="btn btn-primary">Order Now</Link>
              </div>

              <div className="portion-card fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="portion-badge">Popular</div>
                <div className="portion-image">
                  <img src="https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&h=400&fit=crop" alt="Weekly Portion" />
                </div>
                <h3>Weekly Portion</h3>
                <p className="portion-size">1 kg</p>
                <p className="portion-desc">Perfect for 2 people</p>
                <div className="portion-price">
                  <span className="price">Rs. 700</span>
                  <span className="original-price">Rs. 850</span>
                </div>
                <div className="portion-savings">Save Rs. 150</div>
                <Link to="/products" className="btn btn-primary">Order Now</Link>
              </div>

              <div className="portion-card fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="portion-badge">Budget Friendly</div>
                <div className="portion-image">
                  <img src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=400&fit=crop" alt="Mini Portion" />
                </div>
                <h3>Mini Portion</h3>
                <p className="portion-size">500g</p>
                <p className="portion-desc">Perfect for 1 person</p>
                <div className="portion-price">
                  <span className="price">Rs. 400</span>
                  <span className="original-price">Rs. 450</span>
                </div>
                <div className="portion-savings">Save Rs. 50</div>
                <Link to="/products" className="btn btn-primary">Order Now</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="news-section">
        <div className="container">
          <div className="section-title">
            <h2>Latest News</h2>
            <p>Stay updated with Capital Cuts</p>
          </div>
          <div className="news-grid">
            {news.map((item, index) => (
              <div
                key={item.id}
                className="news-card fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="news-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="news-content">
                  <span className="news-date">{item.date}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Experience Freshness?</h2>
            <p>Order now and get your premium halal chicken delivered fresh to your doorstep</p>
            <Link to="/products" className="btn btn-primary">
              Start Shopping
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
