import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';
import emailjs from 'emailjs-com';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phone: '',
    jobTitle: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      'YOUR_SERVICE_ID',     // Replace with your actual service ID
      'YOUR_TEMPLATE_ID',    // Replace with your actual template ID
      form,
      'YOUR_PUBLIC_KEY'      // Replace with your actual public key
    ).then(
      () => {
        alert("Message sent successfully!");
        setForm({
          firstName: '',
          lastName: '',
          email: '',
          company: '',
          phone: '',
          jobTitle: '',
          message: ''
        });
      },
      (error) => {
        alert("Failed to send message. Please try again.");
        console.error(error);
      }
    );
  };

  return (
    <div className="contact-wrapper">
      <div className="contact-info">
        <h3>Get in Touch</h3>
        <p>info@beonandco.com</p>
        <p>marketing@beonandco.com</p>

        <h4>Corporate Office</h4>
        <p>301, The Grand Ultima 2, Sector-1, Bisrakh, Greater Noida West, Gautam Budh Nagar, Uttar Pradesh 201306, INDIA</p>

        <h4>Centre of Excellence</h4>
        <p>301, The Grand Ultima 2, Sector-1, Bisrakh, Greater Noida West, Gautam Budh Nagar, Uttar Pradesh 201306, INDIA</p>

        <h4>APAC Headquarters</h4>
        <p>A301, The Grand Ultima 2, Sector-1, Bisrakh, Greater Noida West, Gautam Budh Nagar, Uttar Pradesh 201306, INDIA</p>
      </div>

      <div className="contact-form-box">
        <h2>Let's Connect</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="row">
            <div className="field">
              <label>First Name*</label>
              <InputText name="firstName" value={form.firstName} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Last Name*</label>
              <InputText name="lastName" value={form.lastName} onChange={handleChange} required />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>Business Email*</label>
              <InputText name="email" value={form.email} onChange={handleChange} required type="email" />
            </div>
            <div className="field">
              <label>Company Name*</label>
              <InputText name="company" value={form.company} onChange={handleChange} required />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>Phone Number*</label>
              <InputText name="phone" value={form.phone} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Job Title</label>
              <InputText name="jobTitle" value={form.jobTitle} onChange={handleChange} />
            </div>
          </div>

          <div className="field">
            <label>Your Message</label>
            <InputTextarea name="message" value={form.message} onChange={handleChange} rows={4} />
          </div>

          <div className="recaptcha-placeholder">
            <input type="checkbox" required /> I'm not a robot (Placeholder)
          </div>

          <Button label="Send Message" type="submit" className="submit-button" />
        </form>
      </div>
    </div>
  );
};

export default Contact;
