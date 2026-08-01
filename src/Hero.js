import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function Hero() {
  const [email, setEmail] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Starting membership for: ${email}`);
  };

  return (
    <div 
      className="text-white text-center py-5 d-flex align-items-center justify-content-center"
      style={{ minHeight: '80vh' }}
    >
      <div className="container px-3" style={{ maxWidth: '800px' }}>
        <h1 className="display-4 fw-bold mb-3">
          Unlimited movies,<br/> shows, and more
        </h1>
        <p className="fs-5 mb-2 fw-bold">
          Plans start at ₹149. Cancel anytime.
        </p><br/>
        <p className="mb-4 display-10">
          Ready to watch? Enter your email to start your membership.
        </p>

        {/* Email Input CTA Form */}
        <form 
          onSubmit={handleSubmit} 
          className="d-flex flex-column flex-md-row gap-2 justify-content-center align-items-center mx-auto"
          style={{ maxWidth: '650px' }}
        >
          {/* Custom Sized Email Input with Hover Effect */}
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

          {/* Custom Sized CTA Button */}
          <button 
            type="submit" 
            className="btn btn-danger fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
            style={{ 
              backgroundColor: '#E50914',
              width: '100%',
              maxWidth: '220px',
              height: '56px',
              fontSize: '1.25rem'
            }}
          >
            Try 7 Days for ₹0 &gt;
          </button>
        </form>

        <small className="text-secondary d-block mt-3">
          New members only. Terms below.
        </small>
      </div>
    </div>
  );
}

export default Hero;