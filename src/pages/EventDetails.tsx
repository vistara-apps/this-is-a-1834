import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Calendar, MapPin, Users, ExternalLink, Mail, Check, X, Clock } from 'lucide-react'
import { useAppContext } from '../contexts/AppContext'

export default function EventDetails() {
  const { id } = useParams<{ id: string }>()
  const { state } = useAppContext()
  
  const event = state.events.find(e => e.eventId === id)

  if (!event) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-dark-text mb-4">Event Not Found</h1>
        <Link to="/" className="btn-primary">
          Back to Dashboard
        </Link>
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

  const rsvpStats = {
    yes: event.guests.filter(g => g.rsvpStatus === 'yes').length,
    no: event.guests.filter(g => g.rsvpStatus === 'no').length,
    pending: event.guests.filter(g => g.rsvpStatus === 'pending').length,
  }

  const responseRate = event.guests.length > 0 
    ? Math.round(((rsvpStats.yes + rsvpStats.no) / event.guests.length) * 100)
    : 0

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">{event.eventName}</h1>
          <p className="text-gray-400 mt-1">Event management and RSVP tracking</p>
        </div>
        <Link
          to={`/hub/${event.eventId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary flex items-center space-x-2"
        >
          <ExternalLink className="w-4 h-4" />
          <span>View Event Hub</span>
        </Link>
      </div>

      {/* Event Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Event Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-dark-text mb-4">Event Details</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Calendar className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-300">Date & Time</p>
                  <p className="text-dark-text">{formatDate(event.eventDate)}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-300">Location</p>
                  <p className="text-dark-text">{event.eventLocation}</p>
                </div>
              </div>
              
              {event.description && (
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 bg-primary/20 rounded mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-300">Description</p>
                    <p className="text-dark-text">{event.description}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Invitation Message */}
          {event.invitationMessage && (
            <div className="card">
              <h2 className="text-xl font-semibold text-dark-text mb-4">Invitation Message</h2>
              <div className="bg-gray-800/50 rounded-lg p-4">
                <pre className="text-gray-300 whitespace-pre-wrap font-sans text-sm leading-relaxed">
                  {event.invitationMessage}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* RSVP Stats */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-dark-text mb-4">RSVP Overview</h2>
            
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-dark-text">{responseRate}%</div>
                <div className="text-sm text-gray-400">Response Rate</div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-gray-300">Attending</span>
                  </div>
                  <span className="text-green-400 font-medium">{rsvpStats.yes}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <X className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-gray-300">Not Attending</span>
                  </div>
                  <span className="text-red-400 font-medium">{rsvpStats.no}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm text-gray-300">Pending</span>
                  </div>
                  <span className="text-yellow-400 font-medium">{rsvpStats.pending}</span>
                </div>
              </div>
              
              <div className="pt-3 border-t border-gray-700">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Total Guests</span>
                  <span className="text-dark-text font-medium">{event.guests.length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                to={`/hub/${event.eventId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full flex items-center justify-center space-x-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Share Event Hub</span>
              </Link>
              
              <button className="btn-outline w-full flex items-center justify-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>Send Reminders</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Guest List */}
      <div className="card">
        <h2 className="text-xl font-semibold text-dark-text mb-6">Guest List</h2>
        
        {event.guests.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No guests added yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Guest</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Email</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Responded</th>
                </tr>
              </thead>
              <tbody>
                {event.guests.map((guest) => (
                  <tr key={guest.guestId} className="border-b border-gray-800">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-primary">
                            {guest.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="text-dark-text">{guest.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-300">{guest.email}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        guest.rsvpStatus === 'yes'
                          ? 'bg-green-500/20 text-green-400'
                          : guest.rsvpStatus === 'no'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {guest.rsvpStatus === 'yes' ? 'Attending' : 
                         guest.rsvpStatus === 'no' ? 'Not Attending' : 'Pending'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-300 text-sm">
                      {guest.respondedAt 
                        ? new Date(guest.respondedAt).toLocaleDateString()
                        : '-'
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}