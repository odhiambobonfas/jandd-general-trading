import { useState } from 'react'
import PageHeader from '../../components/PageHeader/PageHeader'
import Button from '../../components/UI/Button'
import { validateEmail, validatePhone } from '../../utils/helpers'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Invalid phone number format'
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const subject = encodeURIComponent(`Website enquiry: ${formData.subject}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\n${formData.message}`
    )

    setSubmitted(true)
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    })

    // Open the visitor's email app after the success state renders.
    setTimeout(() => {
      window.location.href = `mailto:info@jandgeneraltrading.com?subject=${subject}&body=${body}`
    }, 100)

    setTimeout(() => {
      setSubmitted(false)
    }, 8000)
  }

  return (
    <div className="contact-page">
      <PageHeader 
        title="CONTACT US" 
        subtitle="Get In Touch With Our Trading Team"
      />

      <section className="section">
        <div className="container">
          <div className="contact-intro">
            <h2>Let’s Discuss Your Supply Needs</h2>
            <div className="divider"></div>
            <p>
              Need a quotation, product availability update, or help with procurement? 
              Our team is ready to assist. Fill out the form below or contact us directly.
            </p>
          </div>

          <div className="contact-content-grid">
            <div className="contact-info-section">
              <div className="contact-info-card">
                <div className="contact-info-icon-wrapper">
                  <span className="contact-info-icon">&#9873;</span>
                </div>
                <div>
                  <h3>Headquarters</h3>
                  <p>Juba<br />South Sudan</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon-wrapper">
                  <span className="contact-info-icon">&#9733;</span>
                </div>
                <div>
                  <h3>Regional Supply Network</h3>
                  <p>
                    Kenya | Uganda | Tanzania<br />
                    Rwanda | Ethiopia
                  </p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon-wrapper">
                  <span className="contact-info-icon">&#9742;</span>
                </div>
                <div>
                  <h3>Phone Numbers</h3>
                  <p>
                    <a href="tel:+211929666637">+211929666637</a>
                  </p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon-wrapper">
                  <span className="contact-info-icon">&#9993;</span>
                </div>
                <div>
                  <h3>Email Address</h3>
                  <p>
                    <a href="mailto:info@jandgeneraltrading.com">info@jandgeneraltrading.com</a>
                  </p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon-wrapper">
                  <span className="contact-info-icon">&#9200;</span>
                </div>
                <div>
                  <h3>Working Hours</h3>
                  <p>
                    Monday - Friday: 8:00 AM - 5:00 PM<br />
                    Saturday: By Appointment<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>

              <div className="social-connect">
                <h3>Connect With Us</h3>
                <div className="social-links-contact">
                  <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    LinkedIn
                  </a>
                  <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    Facebook
                  </a>
                  <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                    Twitter
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form-section">
              <div className="contact-form-card">
                <h3>Send Us a Message</h3>
                
                {submitted && (
                  <div className="success-message">
                    Thank you! Your email app should open with the message ready to send. 
                    You can also email us directly at info@jandgeneraltrading.com.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`form-input ${errors.name ? 'error' : ''}`}
                        placeholder="Enter your full name"
                      />
                      {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="email" className="form-label">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`form-input ${errors.email ? 'error' : ''}`}
                        placeholder="your.email@example.com"
                      />
                      {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`form-input ${errors.phone ? 'error' : ''}`}
                        placeholder="+211929666637"
                      />
                      {errors.phone && <span className="error-text">{errors.phone}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="subject" className="form-label">Subject *</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`form-input ${errors.subject ? 'error' : ''}`}
                        placeholder="Quotation, product enquiry, supply contract..."
                      />
                      {errors.subject && <span className="error-text">{errors.subject}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className={`form-textarea ${errors.message ? 'error' : ''}`}
                      placeholder="Tell us what you need, quantities, and delivery location..."
                      rows="5"
                    />
                    {errors.message && <span className="error-text">{errors.message}</span>}
                  </div>

                  <Button type="submit" size="large" className="submit-btn">
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="map-section">
        <div className="container">
          <div className="map-placeholder">
            <p>Juba, South Sudan</p>
            <p className="map-note">Interactive map will be integrated here</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
