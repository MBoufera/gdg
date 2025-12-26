import React from 'react'
import FeedbackForm from './components/FeedbackForm'
import './App.css'

function App() {
  return (
    <div className="App">
      <div className="app-container">
        <header className="app-header">
          <div className="logo-container">
            <img src="/gdg-logo.png" alt="GDG Logo" className="gdg-logo" />
            <img src="/club-logo.png" alt="Club Logo" className="club-logo" />
          </div>
          <h1>DevFest</h1>
          <p className="subtitle">Share Your Feedback</p>
          <div className="gdg-branding">
            <svg className="gdg-small-logo" viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg">
              {/* Blue angle bracket */}
              <path d="M8 5 L18 15 L8 25" fill="#4285F4" stroke="#4285F4" strokeWidth="2.5" strokeLinejoin="round"/>
              {/* Green angle bracket */}
              <path d="M22 5 L32 15 L22 25" fill="#34A853" stroke="#34A853" strokeWidth="2.5" strokeLinejoin="round"/>
            </svg>
            <span className="gdg-text">Google Developer Groups</span>
          </div>
        </header>
        <FeedbackForm />
      </div>
    </div>
  )
}

export default App

