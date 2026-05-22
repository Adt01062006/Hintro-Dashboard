import React, { useState } from 'react'
import { LayoutDashboard, Phone, BookOpen, FileText, Settings, MessageSquarePlus, ChevronRight, X } from 'lucide-react'
import { useUser } from '../../context/UserContext'
import FeedbackModal from './FeedbackModal'
import './Sidebar.css'

const NAV = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: Phone,           label: 'Call History', id: 'calls' },
  { icon: BookOpen,        label: 'Knowledge Base', id: 'kb' },
  { icon: FileText,        label: 'Notes', id: 'notes' },
  { icon: Settings,        label: 'Settings', id: 'settings' },
]

export default function Sidebar({ active, onNav }) {
  const { userId, setUserId } = useUser()
  const [showFeedback, setShowFeedback] = useState(false)

  return (
    <>
      <aside className="sidebar">
        {/* Logo */}
        <div className="sidebar__logo">
          <div className="sidebar__logo-mark">
            <span>H</span>
          </div>
          <span className="sidebar__logo-text">hintro</span>
        </div>

        {/* User toggle */}
        <div className="sidebar__user-toggle">
          <span className="sidebar__toggle-label">Preview as</span>
          <div className="sidebar__toggle-btns">
            <button
              className={`sidebar__toggle-btn ${userId === 'u1' ? 'active' : ''}`}
              onClick={() => setUserId('u1')}
            >
              Empty
            </button>
            <button
              className={`sidebar__toggle-btn ${userId === 'u2' ? 'active' : ''}`}
              onClick={() => setUserId('u2')}
            >
              Active
            </button>
          </div>
        </div>

        {/* Nav */}
        <nav className="sidebar__nav">
          {NAV.map(({ icon: Icon, label, id }) => (
            <button
              key={id}
              className={`sidebar__nav-item ${active === id ? 'active' : ''}`}
              onClick={() => onNav(id)}
            >
              <Icon size={18} />
              <span>{label}</span>
              {active === id && <ChevronRight size={14} className="sidebar__nav-arrow" />}
            </button>
          ))}
        </nav>

        {/* Feedback */}
        <div className="sidebar__bottom">
          <button className="sidebar__feedback-btn" onClick={() => setShowFeedback(true)}>
            <MessageSquarePlus size={16} />
            <span>Give Feedback</span>
          </button>
        </div>
      </aside>

      {showFeedback && <FeedbackModal onClose={() => setShowFeedback(false)} />}
    </>
  )
}
