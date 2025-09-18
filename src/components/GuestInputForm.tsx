import React, { useState } from 'react'
import { X, Plus, Upload, Mail } from 'lucide-react'

interface Guest {
  name: string
  email: string
}

interface GuestInputFormProps {
  guests: Guest[]
  onGuestsChange: (guests: Guest[]) => void
  variant?: 'creation' | 'rsvpCollection'
}

export default function GuestInputForm({ 
  guests, 
  onGuestsChange, 
  variant = 'creation' 
}: GuestInputFormProps) {
  const [newGuest, setNewGuest] = useState({ name: '', email: '' })
  const [bulkEmails, setBulkEmails] = useState('')
  const [showBulkInput, setShowBulkInput] = useState(false)

  const addGuest = () => {
    if (newGuest.name.trim() && newGuest.email.trim()) {
      onGuestsChange([...guests, { ...newGuest }])
      setNewGuest({ name: '', email: '' })
    }
  }

  const removeGuest = (index: number) => {
    onGuestsChange(guests.filter((_, i) => i !== index))
  }

  const processBulkEmails = () => {
    const emails = bulkEmails
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.includes('@'))
      .map(email => ({
        name: email.split('@')[0].replace(/[._]/g, ' '),
        email: email
      }))
    
    const existingEmails = new Set(guests.map(g => g.email))
    const newGuests = emails.filter(guest => !existingEmails.has(guest.email))
    
    onGuestsChange([...guests, ...newGuests])
    setBulkEmails('')
    setShowBulkInput(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addGuest()
    }
  }

  if (variant === 'rsvpCollection') {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-dark-text">Additional Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Dietary Restrictions
            </label>
            <input
              type="text"
              className="input-default"
              placeholder="Any dietary restrictions or allergies?"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Plus One
            </label>
            <select className="input-default">
              <option value="">Will you bring a plus one?</option>
              <option value="yes">Yes, I'll bring someone</option>
              <option value="no">No, just me</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Additional Notes
            </label>
            <textarea
              className="textarea-default"
              placeholder="Anything else we should know?"
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-dark-text">Guest List</h3>
        <button
          onClick={() => setShowBulkInput(!showBulkInput)}
          className="btn-outline flex items-center space-x-2 text-sm"
        >
          <Upload className="w-4 h-4" />
          <span>Bulk Add</span>
        </button>
      </div>

      {/* Bulk Email Input */}
      {showBulkInput && (
        <div className="card bg-gray-800/50 animate-slide-up">
          <h4 className="text-sm font-medium text-dark-text mb-3">Add Multiple Emails</h4>
          <textarea
            value={bulkEmails}
            onChange={(e) => setBulkEmails(e.target.value)}
            className="textarea-default mb-3"
            placeholder="Enter email addresses, one per line:&#10;john@example.com&#10;jane@example.com&#10;..."
            rows={5}
          />
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setShowBulkInput(false)}
              className="btn-outline text-sm"
            >
              Cancel
            </button>
            <button
              onClick={processBulkEmails}
              className="btn-primary text-sm"
            >
              Add Guests
            </button>
          </div>
        </div>
      )}

      {/* Individual Guest Input */}
      <div className="card bg-gray-800/50">
        <h4 className="text-sm font-medium text-dark-text mb-3">Add Individual Guest</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            value={newGuest.name}
            onChange={(e) => setNewGuest({ ...newGuest, name: e.target.value })}
            onKeyPress={handleKeyPress}
            className="input-default"
            placeholder="Guest name"
          />
          <div className="flex space-x-2">
            <input
              type="email"
              value={newGuest.email}
              onChange={(e) => setNewGuest({ ...newGuest, email: e.target.value })}
              onKeyPress={handleKeyPress}
              className="input-default flex-1"
              placeholder="guest@example.com"
            />
            <button
              onClick={addGuest}
              className="btn-primary px-4"
              disabled={!newGuest.name.trim() || !newGuest.email.trim()}
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Guest List */}
      {guests.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-300">
            Guests ({guests.length})
          </h4>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {guests.map((guest, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-800/50 rounded-md animate-fade-in"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-dark-text">
                      {guest.name}
                    </div>
                    <div className="text-xs text-gray-400">{guest.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => removeGuest(index)}
                  className="p-1 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded transition-colors duration-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {guests.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <Mail className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No guests added yet</p>
          <p className="text-sm">Start by adding individual guests or use bulk import</p>
        </div>
      )}
    </div>
  )
}