import React, { useState } from 'react'
import { UserProvider } from './context/UserContext'
import Sidebar from './components/Sidebar/Sidebar'
import Dashboard from './components/Dashboard/Dashboard'
import CallHistory from './components/CallHistory/CallHistory'
import './App.css'

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />
      case 'calls':     return <CallHistory />
      default:          return <PlaceholderPage name={activePage} />
    }
  }

  return (
    <UserProvider>
      <div className="app">
        <Sidebar active={activePage} onNav={setActivePage} />
        <main className="app__main">
          <div className="app__content" key={activePage}>
            {renderPage()}
          </div>
        </main>
      </div>
    </UserProvider>
  )
}

function PlaceholderPage({ name }) {
  return (
    <div className="placeholder-page animate-up">
      <div className="placeholder-page__icon">🚧</div>
      <h2>{name.charAt(0).toUpperCase() + name.slice(1)}</h2>
      <p>This section is coming soon.</p>
    </div>
  )
}
