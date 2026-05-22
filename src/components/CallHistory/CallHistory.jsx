import React, { useState } from 'react'
import { Phone, Clock, Users, ChevronDown, ChevronUp, Search, Filter } from 'lucide-react'
import { useUser } from '../../context/UserContext'
import { useFetch } from '../../hooks/useFetch'
import { api } from '../../utils/api'
import { formatDuration, formatDate, formatTime } from '../../utils/format'
import './CallHistory.css'

const STATUS_COLORS = {
  ended:    { bg: 'var(--color-accent-dim)',    text: 'var(--color-accent)',   dot: 'var(--color-accent)' },
  active:   { bg: 'rgba(34,197,94,0.1)',        text: 'var(--color-success)',  dot: 'var(--color-success)' },
  missed:   { bg: 'rgba(239,68,68,0.1)',        text: 'var(--color-danger)',   dot: 'var(--color-danger)' },
}

function CallRow({ session }) {
  const [expanded, setExpanded] = useState(false)
  const colors = STATUS_COLORS[session.status] || STATUS_COLORS.ended
  const participants = session.participants || []

  return (
    <div className={`call-row ${expanded ? 'expanded' : ''}`}>
      <div className="call-row__main" onClick={() => setExpanded(e => !e)}>
        <div className="call-row__icon">
          <Phone size={16} />
        </div>
        <div className="call-row__info">
          <div className="call-row__top">
            <span className="call-row__client">{session.client || 'Unknown'}</span>
            <span className="call-row__desc">{session.description || '—'}</span>
          </div>
          <div className="call-row__meta">
            <span><Clock size={12} /> {formatDuration(session.total_duration_seconds)}</span>
            <span><Users size={12} /> {participants.length} participant{participants.length !== 1 ? 's' : ''}</span>
            <span>{formatDate(session.started_at)} · {formatTime(session.started_at)}</span>
          </div>
        </div>
        <div className="call-row__right">
          <span className="call-row__status" style={{ background: colors.bg, color: colors.text }}>
            <span className="call-row__status-dot" style={{ background: colors.dot }} />
            {session.status}
          </span>
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </div>

      {expanded && (
        <div className="call-row__details animate-in">
          <div className="call-detail-grid">
            <DetailItem label="Started" value={`${formatDate(session.started_at)} ${formatTime(session.started_at)}`} />
            <DetailItem label="Ended" value={`${formatDate(session.ended_at)} ${formatTime(session.ended_at)}`} />
            <DetailItem label="Duration" value={formatDuration(session.total_duration_seconds)} />
            <DetailItem label="AI Interactions" value={session.ai_interactions ?? 0} />
            <DetailItem label="Language" value={session.language?.join(', ') || 'en'} />
            <DetailItem label="End Reason" value={session.ended_reason?.replace(/_/g, ' ') || '—'} />
          </div>
          {participants.length > 0 && (
            <div className="call-participants">
              <span className="call-participants__label">Participants</span>
              <div className="call-participants__list">
                {participants.map((p, i) => (
                  <span key={i} className={`call-participant ${p.isUser ? 'user' : ''}`}>
                    {p.name} {p.isUser ? '(You)' : ''}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

const DetailItem = ({ label, value }) => (
  <div className="detail-item">
    <span className="detail-item__label">{label}</span>
    <span className="detail-item__value">{value}</span>
  </div>
)

export default function CallHistory() {
  const { userId } = useUser()
  const [limit, setLimit] = useState(10)
  const [search, setSearch] = useState('')
  const { data, loading } = useFetch(() => api.getCallHistory(userId, limit), [userId, limit])

  const sessions = data?.callSessions || []
  const pagination = data?.pagination || {}

  const filtered = sessions.filter(s =>
    !search || s.client?.toLowerCase().includes(search.toLowerCase()) ||
    s.description?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="call-history">
      <div className="call-history__header animate-up">
        <div>
          <h2 className="call-history__title">Call History</h2>
          <p className="call-history__sub">
            {pagination.totalCount ? `${pagination.totalCount} total sessions` : 'All your call sessions'}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="call-history__filters animate-up">
        <div className="call-search">
          <Search size={15} className="call-search__icon" />
          <input
            type="text"
            placeholder="Search by client or description..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="call-search__input"
          />
        </div>
        <div className="call-limit">
          <Filter size={14} />
          <select
            value={limit}
            onChange={e => setLimit(Number(e.target.value))}
            className="call-limit__select"
          >
            <option value={5}>5 per page</option>
            <option value={10}>10 per page</option>
            <option value={20}>20 per page</option>
          </select>
        </div>
      </div>

      {/* List */}
      <div className="call-list">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 80, borderRadius: 12, animationDelay: `${i * 0.08}s` }} />
          ))
        ) : filtered.length > 0 ? (
          filtered.map((session, i) => (
            <div key={session._id} style={{ animationDelay: `${i * 0.05}s` }} className="animate-up">
              <CallRow session={session} />
            </div>
          ))
        ) : (
          <div className="call-empty">
            <div className="call-empty__icon"><Phone size={32} /></div>
            <h3>No calls found</h3>
            <p>{search ? 'Try a different search term' : 'Your call history will appear here once you start using Hintro'}</p>
          </div>
        )}
      </div>

      {/* Pagination info */}
      {!loading && pagination.totalCount > 0 && (
        <div className="call-pagination animate-up">
          Showing {filtered.length} of {pagination.totalCount} sessions
          {pagination.hasNextPage && (
            <button className="call-load-more" onClick={() => setLimit(l => l + 10)}>
              Load more
            </button>
          )}
        </div>
      )}
    </div>
  )
}
