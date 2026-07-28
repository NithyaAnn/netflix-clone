import React from 'react';

function Navbar() {
  return (
    <>
      <br />
      <div className="container custom-section-container">
        <header className="d-flex justify-content-between align-items-center py-3">
          {/* Netflix Red Brand Logo */}
          <img 
            src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAVvRDRqBcLS7fk0Qpns6gQSS3VdMMYtpN_ba4Nzu63yuVrE7JHt-MdKCNAQnJ8SrsPBqivurwF6ugwnAa54jBGNohFD6CNLHDjwQUnPO_cKrHSqgmLOAw0zUe2dRClJd4cchXguY1Bjj.svg" 
            height="40px" 
            width="148"
            alt="Netflix Logo"
          />

          {/* Right Nav Actions */}
          <div className="d-flex align-items-center gap-3">
            
            {/* Custom Netflix Language Selector */}
            <div className="lang-select-wrapper position-relative d-inline-block">
              {/* Left Translate Icon (文A) */}
              <svg 
                className="lang-icon-left position-absolute top-50 translate-middle-y" 
                width="16" 
                height="16" 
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

            {/* Sign In Button */}
            <button 
              className="btn btn-danger btn-sm px-3 fw-bold" 
              style={{ backgroundColor: '#E50914', height: '34px' }}
            >
              Sign In
            </button>

          </div>
        </header>
      </div>
    </>
  );
}

export default Navbar;