import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, Users, Clock, ExternalLink } from 'lucide-react'
import { Event } from '../contexts/AppContext'

interface EventCardProps {
  event: Event
  variant?: 'summary' | 'full'
}

export default function EventCard({ event, variant = 'summary' }: EventCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const rsvpStats = {
    yes: event.guests.filter(g => g.rsvpStatus === 'yes').length,
    no: event.guests.filter(g => g.rsvpStatus === 'no').length,
    pending: event.guests.filter(g => g.rsvpStatus === 'pending').length,
  }

  const isUpcoming = new Date(event.eventDate) > new Date()

  return (
    <div className="card-hoverable animate-fade-in">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-dark-text mb-2">
            {event.eventName}
          </h3>
          <div className="flex items-center space-x-4 text-sm text-gray-400">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(event.eventDate)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatTime(event.eventDate)}</span>
            </div>
          </div>
        </div>
        <div className={`px-2 py-1 rounded text-xs font-medium ${
          isUpcoming 
            ? 'bg-green-500/20 text-green-400' 
            : 'bg-gray-500/20 text-gray-400'
        }`}>
          {isUpcoming ? 'Upcoming' : 'Past'}
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center space-x-2 text-gray-300">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{event.eventLocation}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-gray-300">
          <Users className="w-4 h-4 text-gray-400" />
          <span className="text-sm">
            {event.guests.length} guests invited • {rsvpStats.yes} confirmed
          </span>
        </div>
      </div>

      {variant === 'summary' && event.description && (
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {event.description}
        </p>
      )}

      {/* RSVP Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>RSVP Progress</span>
          <span>{rsvpStats.yes + rsvpStats.no} / {event.guests.length} responded</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-green-500 to-green-400 h-2 rounded-full transition-all duration-300"
            style={{ 
              width: event.guests.length > 0 
                ? `${((rsvpStats.yes + rsvpStats.no) / event.guests.length) * 100}%` 
                : '0%' 
            }}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center">
        <Link
          to={`/event/${event.eventId}`}
          className="text-primary hover:text-primary/80 text-sm font-medium transition-colors duration-200"
        >
          Manage Event →
        </Link>
        
        <Link
          to={`/hub/${event.eventId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-1 text-accent hover:text-accent/80 text-sm font-medium transition-colors duration-200"
        >
          <ExternalLink className="w-3 h-3" />
          <span>Event Hub</span>
        </Link>
      </div>
    </div>
  )
}