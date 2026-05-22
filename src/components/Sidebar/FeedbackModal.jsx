import React, { useState } from 'react'
import { X, Send, CheckCircle } from 'lucide-react'
import './FeedbackModal.css'

const CATEGORIES = ['Bug Report', 'Feature Request', 'UI/UX', 'Performance', 'Other']

export default function FeedbackModal({ onClose }) {
  const [step, setStep] = useState(1) // 1: form, 2: success
  const [form, setForm] = useState({ category: '', message: '', rating: 0 })

  const handleSubmit = () => {
    if (!form.category || !form.message.trim()) return
    const feedback = {
      id: Date.now(),
      ...form,
      submittedAt: new Date().toISOString()
    }
    const existing = JSON.parse(localStorage.getItem('hintro_feedback') || '[]')
    localStorage.setItem('hintro_feedback', JSON.stringify([...existing, feedback]))
    setStep(2)
  }

  return (
    <div className="modal-overlay animate-in" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="feedback-modal animate-up">
        <div className="feedback-modal__header">
          <div>
            <h3 className="feedback-modal__title">Share Feedback</h3>
            <p className="feedback-modal__sub">Help us make Hintro better</p>
          </div>
          <button className="feedback-modal__close" onClick={onClose}><X size={18} /></button>
        </div>

        {step === 1 ? (
          <div className="feedback-modal__body">
            <div className="feedback-field">
              <label>Category</label>
              <div className="feedback-categories">
                {CATEGORIES.map(c => (
                  <button
                    key={c}
                    className={`feedback-cat-btn ${form.category === c ? 'active' : ''}`}
                    onClick={() => setForm(f => ({ ...f, category: c }))}
                  >{c}</button>
                ))}
              </div>
            </div>

            <div className="feedback-field">
              <label>Rating</label>
              <div className="feedback-stars">
                {[1,2,3,4,5].map(n => (
                  <button
                    key={n}
                    className={`feedback-star ${form.rating >= n ? 'active' : ''}`}
                    onClick={() => setForm(f => ({ ...f, rating: n }))}
                  >★</button>
                ))}
              </div>
            </div>

            <div className="feedback-field">
              <label>Message</label>
              <textarea
                placeholder="Tell us what you think..."
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                rows={4}
                className="feedback-textarea"
              />
            </div>

            <button
              className="feedback-submit"
              onClick={handleSubmit}
              disabled={!form.category || !form.message.trim()}
            >
              <Send size={15} />
              Submit Feedback
            </button>
          </div>
        ) : (
          <div className="feedback-success animate-up">
            <CheckCircle size={48} className="feedback-success__icon" />
            <h4>Thank you!</h4>
            <p>Your feedback has been saved and will help improve Hintro.</p>
            <button className="feedback-submit" onClick={onClose}>Done</button>
          </div>
        )}
      </div>
    </div>
  )
}
