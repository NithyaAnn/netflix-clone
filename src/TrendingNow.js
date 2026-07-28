import React, { useRef, useState, useEffect } from 'react';
import './TrendingNow.css';

function TrendingNow({ trendingImages }) {
  const carouselRef = useRef(null);
  const [showLeftBtn, setShowLeftBtn] = useState(false);
  const [showRightBtn, setShowRightBtn] = useState(true);

  const handleScroll = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setShowLeftBtn(scrollLeft > 10);
      setShowRightBtn(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    handleScroll();
  }, [trendingImages]);

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -600 : 600;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="container custom-section-container py-5 text-white position-relative">
      <h4 className="fw-bold lh-sm" style={{fontFamily:"Sans-serif"}}>Trending Now</h4>

      <div className="carousel-wrapper position-relative">
        {showLeftBtn && (
          <button 
            aria-label="Previous" 
            className="carousel-btn btn-left" 
            onClick={() => scroll('left')}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" role="img">
              <path fill="currentColor" fillRule="evenodd" d="m8.414 12 7.293 7.293-1.414 1.414-8-8a1 1 0 0 1 0-1.414l8-8 1.414 1.414z" clipRule="evenodd"></path>
            </svg>
          </button>
        )}

        <div 
          className="film-carousel" 
          ref={carouselRef} 
          onScroll={handleScroll}
        >
          {trendingImages.map((imgUrl, index) => (
            <div key={index} className="trending-card position-relative flex-shrink-0">
              <span className="rank-number position-absolute bottom-0 start-0 fw-bold lh-1">
                {index + 1}
              </span>
              <div className="poster-container rounded-3 overflow-hidden shadow position-relative">
                <img 
                  src={imgUrl} 
                  alt={`Trending ${index + 1}`} 
                  className="w-100 h-100 object-fit-cover" 
                />
              </div>
            </div>
          ))}
        </div>

        {showRightBtn && (
          <button 
            aria-label="Next" 
            className="carousel-btn btn-right" 
            onClick={() => scroll('right')}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" role="img">
              <path fill="currentColor" fillRule="evenodd" d="m15.586 12-7.293 7.293 1.414 1.414 8-8a1 1 0 0 0 0-1.414l-8-8-1.414 1.414z" clipRule="evenodd"></path>
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}

export default TrendingNow;