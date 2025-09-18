import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, MapPin, FileText, Users, Sparkles, Wand2 } from 'lucide-react'
import { useAppContext } from '../contexts/AppContext'
import { useAuth } from '../hooks/useAuth'
import { useAI } from '../hooks/useAI'
import GuestInputForm from '../components/GuestInputForm'

export default function CreateEvent() {
  const navigate = useNavigate()
  const { dispatch } = useAppContext()
  const { user } = useAuth()
  const { generateInvitation, loading: aiLoading } = useAI()

  const [step, setStep] = useState(1)
  const [eventData, setEventData] = useState({
    eventName: '',
    eventDate: '',
    eventLocation: '',
    description: '',
  })
  const [guests, setGuests] = useState<Array<{ name: string; email: string }>>([])
  const [invitationMessage, setInvitationMessage] = useState('')
  const [aiPrompt, setAiPrompt] = useState({
    tone: 'friendly' as 'professional' | 'casual' | 'friendly',
    targetAudience: '',
  })

  const handleEventDataChange = (field: string, value: string) => {
    setEventData(prev => ({ ...prev, [field]: value }))
  }

  const handleGenerateInvitation = async () => {
    try {
      const message = await generateInvitation({
        ...eventData,
        tone: aiPrompt.tone,
        targetAudience: aiPrompt.targetAudience,
      })
      setInvitationMessage(message)
    } catch (error) {
      console.error('Failed to generate invitation:', error)
    }
  }

  const handleCreateEvent = () => {
    if (!user) return

    const event = {
      eventId: `event_${Date.now()}`,
      userId: user.userId,
      ...eventData,
      createdAt: new Date().toISOString(),
      guests: guests.map(guest => ({
        guestId: `guest_${Date.now()}_${Math.random()}`,
        eventId: `event_${Date.now()}`,
        name: guest.name,
        email: guest.email,
        rsvpStatus: 'pending' as const,
        invitedAt: new Date().toISOString(),
      })),
      invitationMessage,
    }

    dispatch({ type: 'ADD_EVENT', payload: event })
    navigate(`/event/${event.eventId}`)
  }

  const isStepValid = (stepNumber: number) => {
    switch (stepNumber) {
      case 1:
        return eventData.eventName && eventData.eventDate && eventData.eventLocation
      case 2:
        return guests.length > 0
      case 3:
        return invitationMessage
      default:
        return false
    }
  }

  const steps = [
    { number: 1, title: 'Event Details', icon: Calendar },
    { number: 2, title: 'Guest List', icon: Users },
    { number: 3, title: 'AI Invitation', icon: Sparkles },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-dark-text mb-2">Create New Event</h1>
        <p className="text-gray-400">Let's set up your event in just a few steps</p>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-center">
        <div className="flex items-center space-x-4">
          {steps.map((stepItem, index) => {
            const Icon = stepItem.icon
            const isActive = step === stepItem.number
            const isCompleted = step > stepItem.number
            const isClickable = step >= stepItem.number || isStepValid(stepItem.number - 1)

            return (
              <React.Fragment key={stepItem.number}>
                <button
                  onClick={() => isClickable && setStep(stepItem.number)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-white'
                      : isCompleted
                      ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                      : isClickable
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={!isClickable}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{stepItem.title}</span>
                </button>
                {index < steps.length - 1 && (
                  <div className={`w-8 h-0.5 ${isCompleted ? 'bg-green-400' : 'bg-gray-700'}`} />
                )}
              </React.Fragment>
            )
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="card animate-fade-in">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-dark-text flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Event Details</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Event Name
                </label>
                <input
                  type="text"
                  value={eventData.eventName}
                  onChange={(e) => handleEventDataChange('eventName', e.target.value)}
                  className="input-default"
                  placeholder="e.g., Summer Product Launch Party"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={eventData.eventDate}
                  onChange={(e) => handleEventDataChange('eventDate', e.target.value)}
                  className="input-default"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={eventData.eventLocation}
                  onChange={(e) => handleEventDataChange('eventLocation', e.target.value)}
                  className="input-default"
                  placeholder="e.g., WeWork Office or Virtual Meeting"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={eventData.description}
                  onChange={(e) => handleEventDataChange('description', e.target.value)}
                  className="textarea-default"
                  placeholder="Tell your guests what to expect..."
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-dark-text flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Guest List</span>
            </h2>

            <GuestInputForm
              guests={guests}
              onGuestsChange={setGuests}
            />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-dark-text flex items-center space-x-2">
              <Sparkles className="w-5 h-5" />
              <span>AI-Generated Invitation</span>
            </h2>

            {!invitationMessage && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Tone
                    </label>
                    <select
                      value={aiPrompt.tone}
                      onChange={(e) => setAiPrompt(prev => ({ 
                        ...prev, 
                        tone: e.target.value as 'professional' | 'casual' | 'friendly' 
                      }))}
                      className="input-default"
                    >
                      <option value="friendly">Friendly</option>
                      <option value="professional">Professional</option>
                      <option value="casual">Casual</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Target Audience
                    </label>
                    <input
                      type="text"
                      value={aiPrompt.targetAudience}
                      onChange={(e) => setAiPrompt(prev => ({ ...prev, targetAudience: e.target.value }))}
                      className="input-default"
                      placeholder="e.g., startup founders, team members"
                    />
                  </div>
                </div>

                <button
                  onClick={handleGenerateInvitation}
                  disabled={aiLoading}
                  className="btn-primary flex items-center space-x-2 w-full justify-center"
                >
                  {aiLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Generating with AI...</span>
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4" />
                      <span>Generate AI Invitation</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {invitationMessage && (
              <div className="space-y-4">
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                  <div className="flex items-center space-x-2 text-green-400 mb-2">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm font-medium">AI-Generated Invitation</span>
                  </div>
                  <textarea
                    value={invitationMessage}
                    onChange={(e) => setInvitationMessage(e.target.value)}
                    className="textarea-default bg-transparent border-0 p-0 focus:ring-0 text-dark-text"
                    rows={10}
                  />
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={handleGenerateInvitation}
                    disabled={aiLoading}
                    className="btn-outline flex items-center space-x-2"
                  >
                    <Wand2 className="w-4 h-4" />
                    <span>Regenerate</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-6 border-t border-gray-700">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={!isStepValid(step)}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleCreateEvent}
              disabled={!isStepValid(step)}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Event
            </button>
          )}
        </div>
      </div>
    </div>
  )
}