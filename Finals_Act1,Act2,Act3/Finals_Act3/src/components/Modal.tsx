import './Modal.css'

interface ModalProps {
  senderName: string
  message: string
  onClose: () => void
}

export default function Modal({ senderName, message, onClose }: ModalProps) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">✉️</div>
        <h2>Message Sent!</h2>
        <p className="modal-subtitle">Your message has been received. I'll get back to you soon.</p>
        <div className="modal-field">
          <div className="field-label">From</div>
          <div className="field-value">{senderName}</div>
        </div>
        <div className="modal-field">
          <div className="field-label">Message</div>
          <div className="field-value">{message}</div>
        </div>
        <button className="modal-close-btn" onClick={onClose}>
          Close ✓
        </button>
      </div>
    </div>
  )
}
