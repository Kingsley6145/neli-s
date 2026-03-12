import React from 'react';
import './Team.css';

const Team = () => {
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
    <section className="team">
      <div className="team-container">
        <div className="team-header">
          <h2 className="team-title">Meet Our Professional Team</h2>
          <p className="team-subtitle">
            Experienced professionals dedicated to your financial success.
          </p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-image">
                <img 
                  src={member.image} 
                  alt={`${member.name} - ${member.title} at NELI'S SOLUTION LLC accounting firm Mobile AL`}
                  className="team-member-image"
                  loading="lazy"
                />
              </div>
              <h3 className="team-name">{member.name}</h3>
              <p className="team-title-text">{member.title}</p>
              <p className="team-description">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
