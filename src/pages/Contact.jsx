import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="page page-static">
      <div className="static-hero">
        <p className="eyebrow">Get in touch</p>
        <h1>Questions, bug reports, forecast requests</h1>
        <p>Send a note and it lands straight in this form, no page reload required.</p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={handleChange('name')}
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange('email')}
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            value={form.message}
            onChange={handleChange('message')}
          />
        </div>

        <button type="submit" className="submit-button">
          Send message
        </button>

        {submitted && (
          <p className="form-success" role="status">
            Thanks, {form.name || 'friend'}. Your message has been noted.
          </p>
        )}
      </form>
    </div>
  )
}
