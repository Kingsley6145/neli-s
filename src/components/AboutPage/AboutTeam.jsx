import React from 'react';
import './AboutTeam.css';

const AboutTeam = () => {
  const teamMembers = [
    {
      name: 'David Martinez',
      title: 'Principal Accountant',
      description: 'With over 8 years of experience in accounting and tax services, David leads our team with expertise and dedication.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face'
    },
    {
      name: 'Emily Rodriguez',
      title: 'Senior Tax Specialist',
      description: 'Specializes in complex tax planning and compliance for businesses of all sizes with a focus on strategic tax optimization.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face'
    },
    {
      name: 'James Thompson',
      title: 'Financial Advisor',
      description: 'Expert in financial consulting and business strategy development, helping clients achieve their long-term financial goals.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
    }
  ];

  return (
    <section className="about-team">
      <div className="about-team-container">
        <div className="about-team-header">
          <h2 className="about-team-title">Our Team</h2>
          <p className="about-team-subtitle">Meet the professionals who make it all possible</p>
        </div>
        <div className="about-team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="about-team-card">
              <div className="about-team-image-wrapper">
                <img 
                  src={member.image} 
                  alt={`${member.name} - ${member.title} at NELI'S SOLUTION LLC accounting firm Mobile AL`}
                  className="about-team-image"
                  loading="lazy"
                />
              </div>
              <h3 className="about-team-name">{member.name}</h3>
              <p className="about-team-role">{member.title}</p>
              <p className="about-team-description">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;
