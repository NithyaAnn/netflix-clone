import React, { useState } from 'react';

function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const faqs = [
    { 
      q: "What is Netflix?", 
      a: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices. You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!" 
    },
    { 
      q: "How much does Netflix cost?", 
      a: "New members can try 7 days of Netflix for ₹0. After the free trial ends, your plan will automatically renew at the regular price depending on the plan you select. Plans range from ₹149 to ₹649. Watch Netflix on your smartphone, tablet, Smart TV, laptop or streaming device. No extra costs, cancel at anytime." 
    },
    { 
      q: "Where can I watch?", 
      a: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles. You can also download your favourite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere." 
    },
    { 
      q: "How do I cancel?", 
      a: "Netflix is flexible. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime." 
    },
    { 
      q: "What can I watch on Netflix?", 
      a: "Netflix has an extensive library of feature films, documentaries, shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want." 
    },
    { 
      q: "Is Netflix good for kids?", 
      a: "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space. Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see." 
    }
  ];

  return (
    <section className="container custom-section-container py-5 text-white">
      <h4 className="fw-bold lh-sm mb-4" style={{ fontFamily: "Sans-serif" }}>Frequently Asked Questions</h4>
      
      <div className="d-flex flex-column gap-2">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-dark rounded-1 overflow-hidden">
            <button 
              className="btn w-100 text-start p-3 d-flex justify-content-between align-items-center fs-5 text-white border-0"
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{ 
                backgroundColor: hoveredIdx === i ? '#414141' : '#2d2d2d',
                transition: 'background-color 0.2s ease-in-out'
              }}
            >
              <span style={{ fontSize: '26px' }}>{faq.q}</span>
              <span className="display-3 fs-1">{openIdx === i ? '×' : '+'}</span>
            </button>
            {openIdx === i && (
              <div 
                className="p-3 border-top border-dark" 
                style={{ 
                  backgroundColor: '#2d2d2d', 
                  whiteSpace: 'pre-line', 
                  fontSize: '26px',
                  borderColor: '#000'
                }}
              >
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;