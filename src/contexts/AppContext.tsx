import React, { createContext, useContext, useReducer, useEffect } from 'react'

interface User {
  userId: string
  email: string
  subscriptionTier: 'free' | 'pro' | 'premium'
  createdAt: string
}

interface Event {
  eventId: string
  userId: string
  eventName: string
  eventDate: string
  eventLocation: string
  description: string
  createdAt: string
  guests: Guest[]
  invitationMessage?: string
}

interface Guest {
  guestId: string
  eventId: string
  name: string
  email: string
  rsvpStatus: 'pending' | 'yes' | 'no'
  additionalInfo?: string
  invitedAt: string
  respondedAt?: string
}

interface AppState {
  user: User | null
  events: Event[]
  loading: boolean
  error: string | null
}

type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_EVENTS'; payload: Event[] }
  | { type: 'ADD_EVENT'; payload: Event }
  | { type: 'UPDATE_EVENT'; payload: Event }
  | { type: 'ADD_GUEST'; payload: { eventId: string; guest: Guest } }
  | { type: 'UPDATE_GUEST'; payload: { eventId: string; guest: Guest } }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }

const initialState: AppState = {
  user: null,
  events: [],
  loading: false,
  error: null,
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_EVENTS':
      return { ...state, events: action.payload }
    case 'ADD_EVENT':
      return { ...state, events: [...state.events, action.payload] }
    case 'UPDATE_EVENT':
      return {
        ...state,
        events: state.events.map(event =>
          event.eventId === action.payload.eventId ? action.payload : event
        ),
      }
    case 'ADD_GUEST':
      return {
        ...state,
        events: state.events.map(event =>
          event.eventId === action.payload.eventId
            ? { ...event, guests: [...event.guests, action.payload.guest] }
            : event
        ),
      }
    case 'UPDATE_GUEST':
      return {
        ...state,
        events: state.events.map(event =>
          event.eventId === action.payload.eventId
            ? {
                ...event,
                guests: event.guests.map(guest =>
                  guest.guestId === action.payload.guest.guestId
                    ? action.payload.guest
                    : guest
                ),
              }
            : event
        ),
      }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    default:
      return state
  }
}

const AppContext = createContext<{
  state: AppState
  dispatch: React.Dispatch<AppAction>
} | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const userData = localStorage.getItem('guestlist-user')
    const eventsData = localStorage.getItem('guestlist-events')

    if (userData) {
      dispatch({ type: 'SET_USER', payload: JSON.parse(userData) })
    }

    if (eventsData) {
      dispatch({ type: 'SET_EVENTS', payload: JSON.parse(eventsData) })
    }
  }, [])

  // Save data to localStorage when state changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('guestlist-user', JSON.stringify(state.user))
    }
  }, [state.user])

  useEffect(() => {
    localStorage.setItem('guestlist-events', JSON.stringify(state.events))
  }, [state.events])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}

export type { User, Event, Guest, AppState, AppAction }