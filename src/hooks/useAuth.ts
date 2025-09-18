import { useAppContext } from '../contexts/AppContext'

export function useAuth() {
  const { state, dispatch } = useAppContext()

  const login = (email: string) => {
    const user = {
      userId: `user_${Date.now()}`,
      email,
      subscriptionTier: 'free' as const,
      createdAt: new Date().toISOString(),
    }
    dispatch({ type: 'SET_USER', payload: user })
  }

  const logout = () => {
    dispatch({ type: 'SET_USER', payload: null })
    localStorage.removeItem('guestlist-user')
    localStorage.removeItem('guestlist-events')
  }

  return {
    user: state.user,
    isAuthenticated: !!state.user,
    login,
    logout,
  }
}