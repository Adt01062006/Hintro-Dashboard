import React from 'react'
import { Phone, Clock, Zap, TrendingUp, Calendar, ChevronRight } from 'lucide-react'
import { useUser } from '../../context/UserContext'
import { useFetch } from '../../hooks/useFetch'
import { api } from '../../utils/api'
import { formatDuration, formatRelative, getInitials } from '../../utils/format'
import './Dashboard.css'

const StatCard = ({ icon: Icon, label, value, sub, accent, loading }) => (
  <div className="stat-card animate-up">
    <div className="stat-card__icon" style={{ '--accent': accent }}>
      <Icon size={18} />
    </div>
    <div className="stat-card__content">
      <span className="stat-card__label">{label}</span>
      {loading
        ? <div className="skeleton" style={{ height: 28, width: 80, marginTop: 4 }} />
        : <span className="stat-card__value">{value}</span>
      }
      {sub && !loading && <span className="stat-card__sub">{sub}</span>}
    </div>
  </div>
)

const EmptyState = ({ icon: Icon, title, desc }) => (
  <div className="empty-state">
    <div className="empty-state__icon"><Icon size={28} /></div>
    <h4 className="empty-state__title">{title}</h4>
    <p className="empty-state__desc">{desc}</p>
  </div>
)

export default function Dashboard() {
  const { userId } = useUser()
  const { data: dashboard, loading: dLoading } = useFetch(() => api.getDashboard(userId), [userId])
  const { data: stats, loading: sLoading } = useFetch(() => api.getStats(userId), [userId])
  const { data: profile, loading: pLoading } = useFetch(() => api.getProfile(userId), [userId])

  const loading = dLoading || sLoading || pLoading
  const name = 'Aditi'
  const initials = 'AD'
  const subscription = dashboard?.subscription
  const usage = dashboard?.usage

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard__header animate-up">
        <div className="dashboard__header-left">
          <div className="dashboard__avatar">
            {pLoading ? <div className="skeleton" style={{width:'100%',height:'100%',borderRadius:'50%'}} /> : initials}
          </div>
          <div>
            {pLoading
              ? <div className="skeleton" style={{ height: 20, width: 140 }} />
              : <h2 className="dashboard__greeting">Good day, Aditi 👋</h2>
            }
            <p className="dashboard__sub">Here's your activity overview</p>
          </div>
        </div>
        {subscription && (
          <div className="dashboard__plan-badge">
            <span className="dashboard__plan-dot" />
            {subscription.plan} · {subscription.billing_cycle}
          </div>
        )}
      </div>

      {/* Stat cards */}
      <div className="dashboard__stats">
        <StatCard
          icon={Phone} label="Total Sessions"
          value={stats?.totalSessions ?? 0}
          accent="var(--color-primary)"
          loading={sLoading}
        />
        <StatCard
          icon={Clock} label="Avg Duration"
          value={formatDuration(stats?.averageDuration)}
          accent="var(--color-accent)"
          loading={sLoading}
        />
        <StatCard
          icon={Zap} label="AI Interactions"
          value={stats?.totalAIInteractions ?? 0}
          sub="This period"
          accent="var(--color-warning)"
          loading={sLoading}
        />
        <StatCard
          icon={TrendingUp} label="KB Files"
          value={usage ? `${usage.kb_files.used} / ${usage.kb_files.limit}` : '0'}
          sub={usage ? `${usage.kb_files.percentage}% used` : ''}
          accent="#f43f5e"
          loading={dLoading}
        />
      </div>

      {/* Usage + Last sessions row */}
      <div className="dashboard__grid">
        {/* Usage breakdown */}
        <div className="dashboard__card animate-up">
          <h3 className="dashboard__card-title">Usage Breakdown</h3>
          {dLoading ? (
            <div className="dashboard__loading-rows">
              {[1,2,3].map(i => <div key={i} className="skeleton" style={{height:40}} />)}
            </div>
          ) : usage ? (
            <div className="usage-list">
              <UsageRow label="Knowledge Base Files" used={usage.kb_files.used} limit={usage.kb_files.limit} pct={usage.kb_files.percentage} color="var(--color-primary)" />
              <UsageRow label="Vocabulary Terms" used={usage.vocab_terms} limit={500} pct={Math.round(usage.vocab_terms/500*100)} color="var(--color-accent)" />
              <UsageRow label="Notes" used={usage.notes} limit={100} pct={Math.round(usage.notes/100*100)} color="var(--color-warning)" />
            </div>
          ) : (
            <EmptyState icon={TrendingUp} title="No usage yet" desc="Start using Hintro to see your stats" />
          )}
        </div>

        {/* Recent sessions */}
        <div className="dashboard__card animate-up">
          <h3 className="dashboard__card-title">Recent Activity</h3>
          {sLoading ? (
            <div className="dashboard__loading-rows">
              {[1,2,3].map(i => <div key={i} className="skeleton" style={{height:40}} />)}
            </div>
          ) : stats?.lastSession?.length > 0 ? (
            <div className="session-list">
              {stats.lastSession.map((date, i) => (
                <div key={i} className="session-row">
                  <div className="session-row__dot" />
                  <div>
                    <span className="session-row__label">Session {i + 1}</span>
                    <span className="session-row__date">{formatRelative(date)}</span>
                  </div>
                  <Calendar size={14} className="session-row__icon" />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon={Calendar} title="No sessions yet" desc="Your recent call sessions will appear here" />
          )}
        </div>
      </div>

      {/* Subscription */}
      {subscription && (
        <div className="dashboard__subscription animate-up">
          <div className="sub-card">
            <div className="sub-card__left">
              <div className="sub-card__badge">{subscription.plan}</div>
              <div>
                <p className="sub-card__name">Professional Plan</p>
                <p className="sub-card__cycle">{subscription.billing_cycle} billing · {subscription.status}</p>
              </div>
            </div>
            <button className="sub-card__btn">Manage Plan <ChevronRight size={14} /></button>
          </div>
        </div>
      )}
    </div>
  )
}

function UsageRow({ label, used, limit, pct, color }) {
  return (
    <div className="usage-row">
      <div className="usage-row__top">
        <span className="usage-row__label">{label}</span>
        <span className="usage-row__count">{used} <span>/ {limit}</span></span>
      </div>
      <div className="usage-bar">
        <div className="usage-bar__fill" style={{ width: `${Math.min(pct, 100)}%`, background: color }} />
      </div>
    </div>
  )
}
