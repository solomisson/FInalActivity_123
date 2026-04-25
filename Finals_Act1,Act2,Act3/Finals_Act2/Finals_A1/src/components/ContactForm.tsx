import { useForm, SubmitHandler } from 'react-hook-form'
import './ContactForm.css'

type ContactValues = {
  senderName: string
  message: string
}

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactValues>()

  const onSubmit: SubmitHandler<ContactValues> = (data) => {
    console.log('Form submitted:', data)
    reset()
  }

  return (
    <section className="contact-form-section">
      <h3>Send Me a Message</h3>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-group">
          <label htmlFor="senderName">Your Name</label>
          <input
            id="senderName"
            type="text"
            placeholder="Juan dela Cruz"
            {...register('senderName', { required: 'Name is required' })}
          />
          {errors.senderName && <span className="error-msg">{errors.senderName.message}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            placeholder="Write your message here..."
            {...register('message', { required: 'Message is required', minLength: { value: 10, message: 'Minimum 10 characters' } })}
          />
          {errors.message && <span className="error-msg">{errors.message.message}</span>}
        </div>
        <button type="submit" className="submit-btn">Send Message</button>
      </form>
    </section>
  )
}
