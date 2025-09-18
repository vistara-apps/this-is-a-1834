import React from 'react'
import { Calendar, Users, TrendingUp, Mail, BarChart3, PieChart } from 'lucide-react'
import { useAppContext } from '../contexts/AppContext'

export default function Analytics() {
  const { state } = useAppContext()
  const { events } = state

  // Calculate overall metrics
  const totalEvents = events.length
  const totalGuests = events.reduce((sum, event) => sum + event.guests.length, 0)
  const totalConfirmed = events.reduce(
    (sum, event) => sum + event.guests.filter(g => g.rsvpStatus === 'yes').length,
    0
  )
  const totalResponded = events.reduce(
    (sum, event) => sum + event.guests.filter(g => g.rsvpStatus !== 'pending').length,
    0
  )

  const responseRate = totalGuests > 0 ? Math.round((totalResponded / totalGuests) * 100) : 0
  const attendanceRate = totalGuests > 0 ? Math.round((totalConfirmed / totalGuests) * 100) : 0

  // Recent events for detailed view
  const recentEvents = events
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  const metrics = [
    {
      name: 'Total Events',
      value: totalEvents,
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
      name: 'Response Rate',
      value: `${responseRate}%`,
      icon: TrendingUp,
      color: 'text-purple-400',
      bg: 'bg-purple-400/10',
    },
    {
      name: 'Attendance Rate',
      value: `${attendanceRate}%`,
      icon: BarChart3,
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
  ]

  if (events.length === 0) {
    return (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-dark-text mb-4">Analytics Dashboard</h1>
          <p className="text-gray-400">Your event insights and performance metrics</p>
        </div>

        <div className="card text-center py-12">
          <PieChart className="w-16 h-16 mx-auto mb-4 text-gray-500" />
          <h2 className="text-xl font-semibold text-dark-text mb-2">No Data Available</h2>
          <p className="text-gray-400 mb-6">
            Create and manage some events to see your analytics here.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-dark-text mb-2">Analytics Dashboard</h1>
        <p className="text-gray-400">Your event insights and performance metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <div key={metric.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-400">{metric.name}</p>
                  <p className="text-2xl font-bold text-dark-text">{metric.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${metric.bg} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${metric.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* RSVP Distribution */}
        <div className="card">
          <h2 className="text-xl font-semibold text-dark-text mb-6">RSVP Distribution</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="text-gray-300">Attending</span>
              </div>
              <span className="text-green-400 font-medium">{totalConfirmed}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="text-gray-300">Not Attending</span>
              </div>
              <span className="text-red-400 font-medium">
                {events.reduce((sum, event) => sum + event.guests.filter(g => g.rsvpStatus === 'no').length, 0)}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span className="text-gray-300">Pending</span>
              </div>
              <span className="text-yellow-400 font-medium">
                {events.reduce((sum, event) => sum + event.guests.filter(g => g.rsvpStatus === 'pending').length, 0)}
              </span>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-gray-700">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Total Invitations Sent</span>
              <span className="text-dark-text font-medium">{totalGuests}</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="card">
          <h2 className="text-xl font-semibold text-dark-text mb-6">Quick Insights</h2>
          <div className="space-y-4">
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium text-green-400">Best Performance</span>
              </div>
              <p className="text-sm text-gray-300">
                {attendanceRate >= 70 
                  ? `Great attendance rate of ${attendanceRate}%!`
                  : responseRate >= 70
                  ? `Good response rate of ${responseRate}%`
                  : 'Keep engaging with your guests!'
                }
              </p>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-blue-400">AI Usage</span>
              </div>
              <p className="text-sm text-gray-300">
                {totalEvents} AI-generated invitation{totalEvents !== 1 ? 's' : ''} created
              </p>
            </div>

            <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-medium text-purple-400">Average Event Size</span>
              </div>
              <p className="text-sm text-gray-300">
                {totalEvents > 0 ? Math.round(totalGuests / totalEvents) : 0} guests per event
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Event Performance Table */}
      <div className="card">
        <h2 className="text-xl font-semibold text-dark-text mb-6">Event Performance</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Event</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Date</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Guests</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Confirmed</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">Response Rate</th>
              </tr>
            </thead>
            <tbody>
              {recentEvents.map((event) => {
                const eventConfirmed = event.guests.filter(g => g.rsvpStatus === 'yes').length
                const eventResponded = event.guests.filter(g => g.rsvpStatus !== 'pending').length
                const eventResponseRate = event.guests.length > 0 
                  ? Math.round((eventResponded / event.guests.length) * 100)
                  : 0

                return (
                  <tr key={event.eventId} className="border-b border-gray-800">
                    <td className="py-3 px-4">
                      <div>
                        <div className="text-dark-text font-medium">{event.eventName}</div>
                        <div className="text-xs text-gray-400">{event.eventLocation}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-300 text-sm">
                      {new Date(event.eventDate).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-gray-300">{event.guests.length}</td>
                    <td className="py-3 px-4">
                      <span className="text-green-400 font-medium">{eventConfirmed}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        eventResponseRate >= 70
                          ? 'bg-green-500/20 text-green-400'
                          : eventResponseRate >= 40
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {eventResponseRate}%
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}