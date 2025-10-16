import React from 'react';
import { Heart, Shield, Star, Users } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about__container page-width">
        {/* Hero Section */}
        <section className="about__hero">
          <h1 className="about__title">Our Story</h1>
          <p className="about__subtitle">
            Handmade with love, designed for beauty
          </p>
        </section>

        {/* Story Section */}
        <section className="about__story">
          <div className="about__content">
            <div className="about__text">
              <h2>Welcome to Alora Cosmeticz</h2>
              <p>
                Founded with a passion for beauty and a commitment to quality, 
                Kikiz Cosmeticz brings you handmade lip products that are as 
                unique as you are. Every gloss, scrub, and balm is carefully 
                crafted with natural ingredients to enhance your natural beauty.
              </p>
              <p>
                We believe that beauty should be fun, accessible, and kind to 
                both you and the planet. That's why all our products are 
                cruelty-free and made with love in small batches to ensure 
                the highest quality.
              </p>
            </div>
            <div className="about__image">
              <img 
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&h=500&fit=crop" 
                alt="Our Workshop" 
              />
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="about__values">
          <h2>Our Values</h2>
          <div className="values__grid">
            <div className="value">
              <div className="value__icon">
                <Heart size={40} />
              </div>
              <h3>Handmade with Love</h3>
              <p>Every product is carefully crafted by hand with attention to detail and quality.</p>
            </div>
            <div className="value">
              <div className="value__icon">
                <Shield size={40} />
              </div>
              <h3>Natural Ingredients</h3>
              <p>We use only the finest natural ingredients that are gentle on your skin.</p>
            </div>
            <div className="value">
              <div className="value__icon">
                <Star size={40} />
              </div>
              <h3>Premium Quality</h3>
              <p>Quality is our priority. We never compromise on the excellence of our products.</p>
            </div>
            <div className="value">
              <div className="value__icon">
                <Users size={40} />
              </div>
              <h3>Community Focused</h3>
              <p>We're proud to be part of the small business community and support local.</p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="about__stats">
          <div className="stats__grid">
            <div className="stat">
              <div className="stat__number">5000+</div>
              <div className="stat__label">Happy Customers</div>
            </div>
            <div className="stat">
              <div className="stat__number">50+</div>
              <div className="stat__label">Products</div>
            </div>
            <div className="stat">
              <div className="stat__number">4.8</div>
              <div className="stat__label">Average Rating</div>
            </div>
            <div className="stat">
              <div className="stat__number">2</div>
              <div className="stat__label">Years of Joy</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;