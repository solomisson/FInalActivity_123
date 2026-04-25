import { useState } from 'react'
import { useForm, SubmitHandler } from 'react-hook-form'
import Modal from './Modal'
import './ContactForm.css'

type ContactValues = {
  senderName: string
  message: string
}

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactValues>()
  const [submitted, setSubmitted] = useState<ContactValues | null>(null)

  const onSubmit: SubmitHandler<ContactValues> = (data) => {
    setSubmitted(data)
    reset()
  }

  return (
    <div className="contact-wrapper">
      <div className="contact-info">
        <p className="section-label">Get In Touch</p>
        <h3>Let's Work Together</h3>
        <p>
          Have a project in mind or just want to say hello? I'd love to hear
          from you. Fill out the form and I'll get back to you as soon as possible.
        </p>
        <div className="contact-details">
          <div className="contact-detail-item">
            <div className="detail-icon">📍</div>
            <span>Philippines</span>
          </div>
          <div className="contact-detail-item">
            <div className="detail-icon">📧</div>
            <span>limkimcarlo@email.com</span>
          </div>
          <div className="contact-detail-item">
            <div className="detail-icon">⏰</div>
            <span>Mon – Fri, 9AM – 6PM PHT</span>
          </div>
        </div>
      </div>

      <div className="contact-form-card">
        <h3>Send a Message</h3>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-group">
            <label htmlFor="senderName">Your Name</label>
            <input
              id="senderName"
              type="text"
              placeholder="e.g. Juan dela Cruz"
              {...register('senderName', { required: 'Name is required' })}
            />
            {errors.senderName && <span className="error-msg">⚠ {errors.senderName.message}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              placeholder="Tell me about your project or inquiry..."
              {...register('message', {
                required: 'Message is required',
                minLength: { value: 10, message: 'Minimum 10 characters' }
              })}
            />
            {errors.message && <span className="error-msg">⚠ {errors.message.message}</span>}
          </div>
          <button type="submit" className="submit-btn">Send Message →</button>
        </form>
      </div>

      {submitted && (
        <Modal
          senderName={submitted.senderName}
          message={submitted.message}
          onClose={() => setSubmitted(null)}
        />
      )}
    </div>
  )
}
