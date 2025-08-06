import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-wrapper">
        <h1 className="about-title">About Us</h1>
        <hr className="divider" />

        <div className="about-row">
          <img src="/4-01.png" alt="Transforming Business" className="about-img" />
          <div className="about-text">
            <h2>Transforming Business Digitally</h2>
            <p>
              At TechSolve, we understand that every business has its own unique needs when it comes to digital transformation.
              Our expert consultants work closely with you to develop customized strategies that optimize your IT infrastructure,
              enhance security, and unlock the full potential of emerging technologies.
            </p>
          </div>
        </div>

        <div className="about-row reverse">
          <div className="about-text">
            <h2>Building Scalable Infrastructure</h2>
            <p>
              TechSolve specializes in designing and implementing scalable, high-performance solutions that grow with your organization.
              Whether you're upgrading your current systems or planning for future expansion, our team helps you build an IT foundation
              that can support long-term success while maintaining the highest levels of reliability and security.
            </p>
          </div>
          <img src="/8-01.png" alt="Scalable Infrastructure" className="about-img" />
        </div>

        <div className="about-row">
          <img src="/4-02.png" alt="Innovation" className="about-img" />
          <div className="about-text">
            <h2>Innovating for Success</h2>
            <p>
              We’re not just about keeping your systems running; we’re about driving progress through the intelligent use of technology.
              By continuously exploring the latest trends and tools in the IT landscape, we deliver forward-thinking solutions
              that help your business stay ahead of the curve.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
