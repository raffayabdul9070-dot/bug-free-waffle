import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <h1 className="fade-in-up">About Capital Cuts</h1>
          <p className="fade-in-up">Your trusted source for premium halal chicken</p>
        </div>
      </div>

      <div className="container">
        <div className="about-content">
          <div className="about-section fade-in-up">
            <div className="section-image">
              <img src="https://images.unsplash.com/photo-1548777123-e216912df7d8?w=600&h=400&fit=crop" alt="Farm" />
            </div>
            <div className="section-text">
              <h2>Our Story</h2>
              <p>Capital Cuts was founded with a simple mission: to bring the freshest, highest-quality halal chicken directly from farm to your doorstep. We understand that quality and freshness matter, which is why we've built our entire business around delivering excellence.</p>
              <p>What started as a small operation has grown into Rawalpindi's most trusted source for premium chicken products, serving hundreds of satisfied customers daily.</p>
            </div>
          </div>

          <div className="values-section">
            <h2 className="section-title-center">Our Values</h2>
            <div className="values-grid">
              <div className="value-card fade-in-up">
                <div className="value-icon">✅</div>
                <h3>100% Halal</h3>
                <p>All our products are certified halal from trusted sources. We never compromise on our religious standards.</p>
              </div>
              <div className="value-card fade-in-up">
                <div className="value-icon">🌟</div>
                <h3>Premium Quality</h3>
                <p>We hand-select only the finest chicken, ensuring every cut meets our high standards of quality.</p>
              </div>
              <div className="value-card fade-in-up">
                <div className="value-icon">❄️</div>
                <h3>Farm Fresh</h3>
                <p>Delivered within 24 hours of processing, our chicken is always fresh, never frozen unless requested.</p>
              </div>
              <div className="value-card fade-in-up">
                <div className="value-icon">🤝</div>
                <h3>Customer First</h3>
                <p>Your satisfaction is our priority. We're committed to providing excellent service and quality products.</p>
              </div>
            </div>
          </div>

          <div className="process-section">
            <h2 className="section-title-center">Our Process</h2>
            <div className="process-timeline">
              <div className="process-step fade-in-up">
                <div className="step-number">1</div>
                <h3>Farm Selection</h3>
                <p>We work with certified farms that follow strict hygiene and quality standards</p>
              </div>
              <div className="process-step fade-in-up">
                <div className="step-number">2</div>
                <h3>Halal Processing</h3>
                <p>All chicken is processed according to Islamic guidelines with proper certification</p>
              </div>
              <div className="process-step fade-in-up">
                <div className="step-number">3</div>
                <h3>Quality Check</h3>
                <p>Every product undergoes rigorous quality inspection before packaging</p>
              </div>
              <div className="process-step fade-in-up">
                <div className="step-number">4</div>
                <h3>Fresh Delivery</h3>
                <p>Temperature-controlled delivery ensures freshness right to your doorstep</p>
              </div>
            </div>
          </div>

          <div className="why-choose-section">
            <h2 className="section-title-center">Why Choose Capital Cuts?</h2>
            <div className="features-list">
              <div className="feature-item fade-in-up">
                <span className="feature-check">✓</span>
                <span>100% Halal Certified Products</span>
              </div>
              <div className="feature-item fade-in-up">
                <span className="feature-check">✓</span>
                <span>Same-day delivery in Rawalpindi/Islamabad</span>
              </div>
              <div className="feature-item fade-in-up">
                <span className="feature-check">✓</span>
                <span>Temperature-controlled transportation</span>
              </div>
              <div className="feature-item fade-in-up">
                <span className="feature-check">✓</span>
                <span>Hygienically packed and sealed</span>
              </div>
              <div className="feature-item fade-in-up">
                <span className="feature-check">✓</span>
                <span>Competitive pricing without quality compromise</span>
              </div>
              <div className="feature-item fade-in-up">
                <span className="feature-check">✓</span>
                <span>24/7 customer support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
