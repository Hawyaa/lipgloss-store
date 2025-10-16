import React, { useState } from 'react';
import { Truck, RotateCcw, Shield, Mail } from 'lucide-react';
import './Policies.css';

const Policies = () => {
  const [activePolicy, setActivePolicy] = useState('shipping');

  const policies = {
    shipping: {
      title: "Shipping Policy",
      icon: <Truck size={24} />,
      content: `
        <h3>Free Shipping on Orders Over $50</h3>
        <p>We offer free standard shipping on all orders over $50 within the United States.</p>
        
        <h3>Processing Time</h3>
        <p>All orders are processed within 1-3 business days. Orders are not shipped or delivered on weekends or holidays.</p>
        
        <h3>Shipping Methods</h3>
        <ul>
          <li>Standard Shipping: 3-7 business days</li>
          <li>Express Shipping: 2-3 business days</li>
          <li>Overnight Shipping: 1 business day</li>
        </ul>
        
        <h3>International Shipping</h3>
        <p>We currently ship to select international destinations. Shipping costs and delivery times vary by location.</p>
      `
    },
    returns: {
      title: "Return Policy",
      icon: <RotateCcw size={24} />,
      content: `
        <h3>30-Day Return Policy</h3>
        <p>We want you to be completely satisfied with your purchase. If you're not happy, we'll make it right.</p>
        
        <h3>Return Conditions</h3>
        <ul>
          <li>Items must be returned within 30 days of delivery</li>
          <li>Products must be unused and in original packaging</li>
          <li>Return shipping costs are the responsibility of the customer</li>
          <li>Sale items are final sale and cannot be returned</li>
        </ul>
        
        <h3>How to Return</h3>
        <p>Contact our customer service team at support@kikizcosmeticz.com to initiate a return.</p>
      `
    },
    privacy: {
      title: "Privacy Policy",
      icon: <Shield size={24} />,
      content: `
        <h3>Your Privacy Matters</h3>
        <p>We are committed to protecting your personal information and your right to privacy.</p>
        
        <h3>Information We Collect</h3>
        <ul>
          <li>Personal identification information (Name, email address, phone number, etc.)</li>
          <li>Payment information (processed securely through our payment processors)</li>
          <li>Technical data (IP address, browser type, etc.)</li>
        </ul>
        
        <h3>How We Use Your Information</h3>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Process your orders and payments</li>
          <li>Communicate with you about your orders</li>
          <li>Send you marketing communications (with your consent)</li>
          <li>Improve our products and services</li>
        </ul>
      `
    },
    contact: {
      title: "Contact Us",
      icon: <Mail size={24} />,
      content: `
        <h3>Get In Touch</h3>
        <p>We'd love to hear from you! Here's how you can reach us:</p>
        
        <h3>Customer Service Hours</h3>
        <p>Monday - Friday: 9:00 AM - 6:00 PM EST<br>
        Saturday: 10:00 AM - 4:00 PM EST<br>
        Sunday: Closed</p>
        
        <h3>Contact Information</h3>
        <ul>
          <li>Email: support@kikizcosmeticz.com</li>
          <li>Phone: (555) 123-4567</li>
          <li>Response Time: We typically respond within 24 hours</li>
        </ul>
        
        <h3>Social Media</h3>
        <p>Follow us on social media for updates, promotions, and beauty tips!</p>
      `
    }
  };

  return (
    <div className="policies">
      <div className="policies__container page-width">
        <h1 className="policies__title">Store Policies</h1>
        
        <div className="policies__content">
          {/* Policy Navigation */}
          <nav className="policies__nav">
            {Object.entries(policies).map(([key, policy]) => (
              <button
                key={key}
                className={`policies__nav-btn ${activePolicy === key ? 'policies__nav-btn--active' : ''}`}
                onClick={() => setActivePolicy(key)}
              >
                {policy.icon}
                {policy.title}
              </button>
            ))}
          </nav>

          {/* Policy Content */}
          <div className="policies__main">
            <div className="policy__content">
              <h2 className="policy__title">
                {policies[activePolicy].icon}
                {policies[activePolicy].title}
              </h2>
              <div 
                className="policy__text"
                dangerouslySetInnerHTML={{ __html: policies[activePolicy].content }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Policies;