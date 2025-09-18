import { useState } from 'react'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export function useAI() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateInvitation = async (eventDetails: {
    eventName: string
    eventDate: string
    eventLocation: string
    description: string
    tone?: 'professional' | 'casual' | 'friendly'
    targetAudience?: string
  }) => {
    setLoading(true)
    setError(null)

    try {
      // Demo response for when API key is not available
      if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
        await new Promise(resolve => setTimeout(resolve, 1500)) // Simulate API delay
        
        const demoMessage = `🎉 You're Invited to ${eventDetails.eventName}!

Dear Friend,

I'm excited to invite you to ${eventDetails.eventName} on ${new Date(eventDetails.eventDate).toLocaleDateString('en-US', { 
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
})} at ${eventDetails.eventLocation}.

${eventDetails.description}

This promises to be an amazing event and I would love to have you there! Please let me know if you can make it.

Looking forward to seeing you there!

Best regards,
Your Host

P.S. Don't forget to RSVP so we can plan accordingly!`

        setLoading(false)
        return demoMessage
      }

      const completion = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: `You are an AI assistant that creates personalized, engaging event invitations. Create invitations that are warm, professional, and encourage attendance. Include emojis sparingly and appropriately.`
          },
          {
            role: 'user',
            content: `Create a personalized invitation for the following event:
            
Event Name: ${eventDetails.eventName}
Date: ${eventDetails.eventDate}
Location: ${eventDetails.eventLocation}
Description: ${eventDetails.description}
Tone: ${eventDetails.tone || 'friendly'}
Target Audience: ${eventDetails.targetAudience || 'general'}

Make it engaging and include a clear call to action for RSVP.`
          }
        ],
        max_tokens: 500,
        temperature: 0.7,
      })

      const message = completion.choices[0]?.message?.content
      if (!message) {
        throw new Error('No invitation generated')
      }

      setLoading(false)
      return message
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate invitation'
      setError(errorMessage)
      setLoading(false)
      throw new Error(errorMessage)
    }
  }

  return {
    generateInvitation,
    loading,
    error,
  }
}