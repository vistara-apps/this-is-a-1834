import React, { useState } from 'react'
import { Sparkles, Mail, ArrowRight } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setLoading(true)
    // Simulate login delay
    await new Promise(resolve => setTimeout(resolve, 500))
    login(email)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-purple-900/20 to-blue-900/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-dark-text mb-2">
            Welcome to GuestlistAI
          </h1>
          <p className="text-gray-400">
            Your AI co-host for effortless event invitations and RSVPs
          </p>
        </div>

        {/* Login Form */}
        <div className="card">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-default pl-10"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !email.trim()}
              className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-700">
            <div className="text-xs text-gray-400 text-center">
              <p className="mb-2">✨ Free tier includes:</p>
              <ul className="space-y-1">
                <li>• Up to 2 events per month</li>
                <li>• 10 AI-generated messages</li>
                <li>• Basic RSVP management</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Features Preview */}
        <div className="mt-8 grid grid-cols-1 gap-4 text-center">
          <div className="bg-dark-surface/50 rounded-lg p-4 border border-gray-800">
            <h3 className="text-sm font-medium text-dark-text mb-1">
              AI-Powered Invitations
            </h3>
            <p className="text-xs text-gray-400">
              Generate personalized messages that increase response rates
            </p>
          </div>
          <div className="bg-dark-surface/50 rounded-lg p-4 border border-gray-800">
            <h3 className="text-sm font-medium text-dark-text mb-1">
              Streamlined RSVPs
            </h3>
            <p className="text-xs text-gray-400">
              Simple guest experience with real-time tracking
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}