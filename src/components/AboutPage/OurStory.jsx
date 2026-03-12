import React from 'react';
import './OurStory.css';

const OurStory = () => {
  return (
    <section className="our-story">
      <div className="our-story-container">
        <h2 className="our-story-title">Our Story</h2>
        <div className="our-story-content">
          <p className="our-story-text">
            NELI'S SOLUTION LLC was established in 2019 with a simple mission: to provide exceptional accounting and financial services to businesses and individuals throughout Alabama. Since our founding, we have been committed to delivering personalized, professional service that helps our clients achieve their financial goals.
          </p>
          <p className="our-story-text">
            Our team combines years of experience with a deep understanding of the unique challenges facing businesses today. We stay current with the latest tax laws, accounting standards, and technology to ensure our clients receive the most accurate and efficient service possible.
          </p>
          <p className="our-story-text">
            Located in Mobile, Alabama, we serve clients throughout the state and beyond, offering both in-person and remote services to accommodate your needs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
