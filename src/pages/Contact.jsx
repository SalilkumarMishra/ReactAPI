import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-lg-5">
          
          {/* Header */}
          <div className="mb-5 page-header contact-header">
            <p className="text-uppercase small mb-2 text-contact fw-semibold">Get In Touch</p>
            <h1 className="display-6 fw-semibold text-dark mb-2">Contact</h1>
            <p className="text-secondary">Have a question? Send us a message.</p>
          </div>
          
          {submitted ? (
            <div className="bg-light rounded p-4 text-center">
              <div className="text-success mb-2" style={{ fontSize: '2rem' }}>✓</div>
              <p className="text-dark fw-semibold mb-1">Message Sent</p>
              <p className="text-muted small mb-0">We'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="form-label small text-muted">Name</label>
                <input
                  type="text"
                  className="form-control border-0 bg-contact py-2"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="form-label small text-muted">Email</label>
                <input
                  type="email"
                  className="form-control border-0 bg-contact py-2"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="form-label small text-muted">Message</label>
                <textarea
                  className="form-control border-0 bg-contact"
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-contact px-4 py-2">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default Contact
