import React, { useState } from 'react';
import './Footer.css';

function Footer() {
  const [email, setEmail] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Starting membership for: ${email}`);
  };

  const footerLinks = [
    { title: "FAQ", url: "#" },
    { title: "Help Centre", url: "#" },
    { title: "Account", url: "#" },
    { title: "Media Centre", url: "#" },
    { title: "Investor Relations", url: "#" },
    { title: "Jobs", url: "#" },
    { title: "Ways to Watch", url: "#" },
    { title: "Terms of Use", url: "#" },
    { title: "Privacy", url: "#" },
    { title: "Cookie Preferences", url: "#" },
    { title: "Corporate Information", url: "#" },
    { title: "Contact Us", url: "#" },
    { title: "Speed Test", url: "#" },
    { title: "Legal Notices", url: "#" },
    { title: "Only on Netflix", url: "#" },
  ];

  return (
    <footer className="bg-black text-secondary py-5">
      {/* 1. Top Email Form Section */}
      <div className="container text-center text-white mb-4">
        <p className="mb-3 fs-6">
          Ready to watch? Enter your email to start your membership.
        </p>
        <form 
          onSubmit={handleSubmit} 
          className="row g-2 justify-content-center align-items-center mb-3 mx-auto"
          style={{ maxWidth: '850px' }}
        >
          <div className="col-12 col-md-7">
            <input 
            type="email" 
            className="form-control text-white"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            required
            data-bs-theme="dark"
            style={{
              width: '100%',
              maxWidth: '350px',
              height: '56px',
              fontSize: '1rem',
              backgroundColor: isHovered ? 'rgba(15, 15, 15, 0.85)' : 'rgba(22, 22, 22, 0.7)',
              borderColor: isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.3)',
              transition: 'border-color 0.2s ease, background-color 0.2s ease'
            }}
          />
          </div>
          <div className="col-12 col-md-5">
            <button 
              type="submit" 
              className="btn btn-danger btn-lg w-100 fw-bold"
              style={{ backgroundColor: '#E50914' }}
            >
              Try 7 Days for ₹0 &gt;
            </button>
          </div>
        </form>
      </div>

      {/* 2. Lower Section */}
      <div className="container custom-section-container">
        
        {/* Offer Terms Disclaimer */}
        <div className="text-center text-md-start mb-5">
          <p className="text-secondary mx-auto mx-md-0" style={{ fontSize: '1rem' }}>
            This offer is only valid for new members. This offer is non-transferrable. You agree that Netflix will charge the membership fee at the end of the free trial to your payment method and will automatically continue your membership until you cancel. Some methods of payment may not be eligible to redeem this offer.
          </p>
        </div>

        {/* Customer Service Phone Number */}
        <div className="mb-4">
          <span>Questions? Call </span>
          <a href="tel:000-800-919-1743" className="text-secondary text-decoration-underline">
            000-800-919-1743
          </a>
        </div>

        {/* Footer Navigation Links Grid */}
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 g-2 mb-4 small">
          {footerLinks.map((link, idx) => (
            <div key={idx} className="col">
              <a href={link.url} className="text-secondary text-decoration-underline d-inline-block">
                {link.title}
              </a>
            </div>
          ))}
        </div>

        {/* Language Selector Button */}
<div className="mb-4">
  <div className="lang-select-wrapper position-relative d-inline-block">
    
    {/* Left Translate Icon (文A) */}
    <svg 
      className="lang-icon-left position-absolute top-50 translate-middle-y" 
      width="24" 
      height="24" 
      viewBox="0 0 16 16" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M10.22 2.25a.75.75 0 0 0-.82.172l-1.5 1.5a.75.75 0 0 0 .002 1.06l.53.528a4.42 4.42 0 0 1-1.042 1.764 6.77 6.77 0 0 1-1.34-1.291.75.75 0 0 0-1.2 0l-.307.41a.75.75 0 0 0 .153 1.03 8.28 8.28 0 0 0 1.83 1.624L4 11.25a.75.75 0 0 0 0 1.5h1.5l1.03-1.03c.53.253 1.095.457 1.688.605a.75.75 0 0 0 .364-1.455 8.1 8.1 0 0 1-1.424-.51L8.5 9.02l1.205 1.205a.75.75 0 0 0 1.06 0l2.5-2.5a.75.75 0 0 0 0-1.06L10.22 2.25Zm.06 2.378L11.53 5.88l-1.25 1.25-1.25-1.25 1.25-1.25Z" 
        fill="currentColor"
      />
      <path 
        d="M2.5 4.25a.75.75 0 0 1 .75-.75h5a.75.75 0 0 1 0 1.5h-5a.75.75 0 0 1-.75-.75ZM5 1.75a.75.75 0 0 1 .75-.75h.01a.75.75 0 0 1 .75.75v1.75H5V1.75Z" 
        fill="currentColor"
      />
    </svg>

    {/* Dropdown Select Element */}
    <select className="netflix-lang-select">
      <option value="en">English</option>
      <option value="hi">Hindi</option>
    </select>

    {/* Right Caret Arrow Icon */}
    <svg 
      className="lang-icon-right position-absolute top-50 translate-middle-y" 
      width="10" 
      height="6" 
      viewBox="0 0 10 6" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M0 0L5 6L10 0H0Z" fill="currentColor" />
    </svg>

  </div>
</div>

        {/* Country Label & reCAPTCHA Note */}
        <p className="Net_India">Netflix India</p>
        <p className="text-secondary" style={{ fontSize: '0.75rem' }}>
          This page is protected by Google reCAPTCHA to ensure you're not a bot.
        </p>

      </div>
      <div style={{ height: '150px' }}></div>
    </footer>
  );
}

export default Footer;