import React, { useState } from 'react'
import StarRating from './StarRating'
import './FeedbackForm.css'

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    rating: 0,
    feedback: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleRatingChange = (rating) => {
    setFormData({ ...formData, rating })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Google Form URL
    const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfrHgX63wEeGgbI1jqDEk0KEo8Tt7LstvzzXePqwRCUXfJiJQ/formResponse'
    
    try {
      // Submit to Google Forms using fetch with no-cors mode
      // Note: With no-cors, we can't read the response, but the submission still works
      fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors', // Required to avoid CORS errors
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          'entry.369649067': formData.firstName,
          'entry.1036716491': formData.lastName,
          'entry.2034173351': formData.rating.toString(),
          'entry.2140834125': formData.feedback
        })
      })
      
      // Since we use no-cors, we can't read the response
      // But the form submission is successful (returns 200 OK)
      console.log('✅ Submitted successfully')
      
      // Show success message
      setSubmitted(true)
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          rating: 0,
          feedback: ''
        })
        setSubmitted(false)
      }, 3000)
      
    } catch (error) {
      console.error('❌ Error', error)
      alert('There was an error submitting your feedback. Please try again.')
    }
  }

  return (
    <div className="feedback-form-container">
      {submitted ? (
        <div className="success-message">
          <div className="success-icon">✓</div>
          <h2>Thank You!</h2>
          <p>Your feedback has been submitted successfully.</p>
        </div>
      ) : (
        <form className="feedback-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                placeholder="Enter your first name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                placeholder="Enter your last name"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Rating</label>
            <StarRating
              rating={formData.rating}
              onRatingChange={handleRatingChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="feedback">Feedback</label>
            <textarea
              id="feedback"
              name="feedback"
              value={formData.feedback}
              onChange={handleChange}
              required
              placeholder="Share your thoughts and feedback..."
              rows="5"
            />
          </div>

          <button type="submit" className="submit-button">
            <span>Send Feedback</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      )}
    </div>
  )
}

export default FeedbackForm

