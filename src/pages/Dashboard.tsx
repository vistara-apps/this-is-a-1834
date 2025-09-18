import React from 'react'
import { Plus, Calendar, Users, TrendingUp, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'
import { useAuth } from '../hooks/useAuth'
import EventCard from '../components/EventCard'

export default function Dashboard() {
  const { state } = useAppContext()
  const { user } = useAuth()
  const { events } = state

  const upcomingEvents = events.filter(event => new Date(event.eventDate) > new Date())
  const pastEvents = events.filter(event => new Date(event.eventDate) <= new Date())

  const totalGuests = events.reduce((sum, event) => sum + event.guests.length, 0)
  const totalConfirmed = events.reduce(
    (sum, event) => sum + event.guests.filter(g => g.rsvpStatus === 'yes').length,
    0
  )

  const stats = [
    {
      name: 'Total Events',
      value: events.length,
      icon: Calendar,
      color: 'text-blue-400',
      bg: 'bg-blue-400/10',
    },
    {
      name: 'Total Guests',
      value: totalGuests,
      icon: Users,
      color: 'text-green-400',
      bg: 'bg-green-400/10',
    },
    {
      name: 'Confirmed RSVPs',
      value: totalConfirmed,
      icon: TrendingUp,
      color: 'text-purple-400',
      bg: 'bg-purple-400/10',
    },
    {
      name: 'AI Messages Used',
      value: events.length, // Simplified - each event = 1 AI message
      icon: Sparkles,
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
  ]

  if (events.length === 0) {
    return (
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-dark-text mb-4">
            Welcome to GuestlistAI! 👋
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Ready to create your first AI-powered event? Let's get started with a few simple steps.
          </p>
        </div>

        {/* Quick Start Guide */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="w-12 h-12 bg-primary/20 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl">1️⃣</span>
            </div>
            <h3 className="text-lg font-semibold text-dark-text mb-2">Create Event</h3>
            <p className="text-gray-400 text-sm">
              Add your event details, date, location, and description
            </p>
          </div>
          
          <div className="card text-center">
            <div className="w-12 h-12 bg-accent/20 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl">2️⃣</span>
            </div>
            <h3 className="text-lg font-semibold text-dark-text mb-2">Generate Invites</h3>
            <p className="text-gray-400 text-sm">
              Let AI craft personalized invitations for your guests
            </p>
          </div>
          
          <div className="card text-center">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl">3️⃣</span>
            </div>
            <h3 className="text-lg font-semibold text-dark-text mb-2">Track RSVPs</h3>
            <p className="text-gray-400 text-sm">
              Monitor responses and manage your guest list effortlessly
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/create-event"
            className="btn-primary inline-flex items-center space-x-2 text-lg px-8 py-4"
          >
            <Plus className="w-5 h-5" />
            <span>Create Your First Event</span>
          </Link>
        </div>

        {/* Subscription Info */}
        <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-dark-text mb-2">
              Free Tier - {user?.subscriptionTier}
            </h3>
            <p className="text-gray-300 mb-4">
              You have <strong>2 events</strong> and <strong>10 AI messages</strong> remaining this month
            </p>
            <div className="flex justify-center space-x-4 text-sm text-gray-400">
              <span>✓ Event Hub Pages</span>
              <span>✓ RSVP Management</span>
              <span>✓ Basic Analytics</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Dashboard</h1>
          <p className="text-gray-400 mt-1">
            Manage your events and track engagement
          </p>
        </div>
        <Link
          to="/create-event"
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Event</span>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-400">{stat.name}</p>
                  <p className="text-2xl font-bold text-dark-text">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-dark-text">Upcoming Events</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => (
              <EventCard key={event.eventId} event={event} />
            ))}
          </div>
        </div>
      )}

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-dark-text">Past Events</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pastEvents.slice(0, 4).map((event) => (
              <EventCard key={event.eventId} event={event} />
            ))}
          </div>
          {pastEvents.length > 4 && (
            <div className="text-center">
              <Link
                to="/analytics"
                className="text-primary hover:text-primary/80 font-medium"
              >
                View All Past Events →
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  )
}