import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Calendar, MapPin, Check, X, Sparkles } from 'lucide-react'
import { useAppContext } from '../contexts/AppContext'
import GuestInputForm from '../components/GuestInputForm'

export default function EventHub() {
  const { eventId } = useParams<{ eventId: string }>()
  const { state, dispatch } = useAppContext()
  const [guestName, setGuestName] = useState('')
  const [guestEmail, setGuestEmail] = useState('')
  const [rsvpStatus, setRsvpStatus] = useState<'yes' | 'no'>('yes')
  const [additionalInfo, setAdditionalInfo] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  
  const event = state.events.find(e => e.eventId === eventId)

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-bg via-purple-900/20 to-blue-900/20 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-dark-text mb-4">Event Not Found</h1>
          <p className="text-gray-400">This event may have been removed or the link is invalid.</p>
        </div>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const handleRSVP = () => {
    if (!guestName.trim() || !guestEmail.trim()) return

    const newGuest = {
      guestId: `guest_${Date.now()}_${Math.random()}`,
      eventId: event.eventId,
      name: guestName,
      email: guestEmail,
      rsvpStatus,
      additionalInfo: additionalInfo.trim() || undefined,
      invitedAt: new Date().toISOString(),
      respondedAt: new Date().toISOString(),
    }

    dispatch({
      type: 'ADD_GUEST',
      payload: { eventId: event.eventId, guest: newGuest }
    })

    setIsSubmitted(true)
  }

  const rsvpStats = {
    yes: event.guests.filter(g => g.rsvpStatus === 'yes').length,
    total: event.guests.length,
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-bg via-purple-900/20 to-blue-900/20 flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center">
          <div className="card">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-400" />
            </div>
            <h1 className="text-2xl font-bold text-dark-text mb-4">
              {rsvpStatus === 'yes' ? 'Thanks for confirming!' : 'Thanks for letting us know'}
            </h1>
            <p className="text-gray-400 mb-6">
              {rsvpStatus === 'yes' 
                ? `We're excited to see you at ${event.eventName}!`
                : "We appreciate you letting us know you can't make it."
              }
            </p>
            {rsvpStatus === 'yes' && (
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 text-left">
                <h3 className="font-semibold text-dark-text mb-2">Event Details</h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(event.eventDate)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{event.eventLocation}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-purple-900/20 to-blue-900/20">
      {/* Header */}
      <header className="bg-dark-surface/80 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-dark-text">GuestlistAI</h1>
              <p className="text-sm text-gray-400">Event Hub</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Event Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <h1 className="text-3xl font-bold text-dark-text mb-4">{event.eventName}</h1>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="text-gray-300">{formatDate(event.eventDate)}</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="text-gray-300">{event.eventLocation}</span>
                </div>
              </div>

              {event.description && (
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <p className="text-gray-300 leading-relaxed">{event.description}</p>
                </div>
              )}
            </div>

            {/* Invitation Message */}
            {event.invitationMessage && (
              <div className="card">
                <h2 className="text-xl font-semibold text-dark-text mb-4">Message from Host</h2>
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <pre className="text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">
                    {event.invitationMessage}
                  </pre>
                </div>
              </div>
            )}
          </div>

          {/* RSVP Form */}
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-semibold text-dark-text mb-6">RSVP</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="input-default"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="input-default"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Will you attend?
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="rsvp"
                        value="yes"
                        checked={rsvpStatus === 'yes'}
                        onChange={(e) => setRsvpStatus(e.target.value as 'yes' | 'no')}
                        className="w-4 h-4 text-primary"
                      />
                      <span className="text-gray-300">Yes, I'll be there!</span>
                    </label>
                    <label className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="rsvp"
                        value="no"
                        checked={rsvpStatus === 'no'}
                        onChange={(e) => setRsvpStatus(e.target.value as 'yes' | 'no')}
                        className="w-4 h-4 text-primary"
                      />
                      <span className="text-gray-300">Sorry, can't make it</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    className="textarea-default"
                    placeholder="Dietary restrictions, plus one, or other notes..."
                    rows={3}
                  />
                </div>

                <button
                  onClick={handleRSVP}
                  disabled={!guestName.trim() || !guestEmail.trim()}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit RSVP
                </button>
              </div>
            </div>

            {/* Event Stats */}
            <div className="card">
              <h3 className="text-lg font-semibold text-dark-text mb-4">Event Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Confirmed Guests</span>
                  <span className="text-dark-text font-medium">{rsvpStats.yes}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Total Responses</span>
                  <span className="text-dark-text font-medium">{rsvpStats.total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}