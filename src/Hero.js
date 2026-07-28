import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function Hero() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Starting membership for: ${email}`);
  };

  return (
    <div 
      className="text-white text-center py-5 d-flex align-items-center justify-content-center"
      style={{
        minHeight: '80vh',
      }}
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
          style={{ maxWidth: '650px' }} /* Controls total combined width limit */
        >
          {/* Custom Sized Email Input */}
          <input 
            type="email" 
            className="form-control text-white border-secondary"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            data-bs-theme="dark"
            style={{
              width: '100%',
              maxWidth: '350px',   /* <--- ADJUST EMAIL INPUT WIDTH HERE */
              height: '56px',       /* <--- ADJUST HEIGHT HERE */
              fontSize: '1rem',
              backgroundColor: 'rgba(22, 22, 22, 0.7)'
            }}
          />

          {/* Custom Sized CTA Button */}
          <button 
            type="submit" 
            className="btn btn-danger fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
            style={{ 
              backgroundColor: '#E50914',
              width: '100%',
              maxWidth: '220px',   /* <--- ADJUST BUTTON WIDTH HERE */
              height: '56px',       /* <--- ADJUST HEIGHT HERE */
              fontSize: '1.25rem'   /* <--- ADJUST BUTTON TEXT SIZE HERE */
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