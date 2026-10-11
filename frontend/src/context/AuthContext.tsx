import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { User, AuthTokens } from '@/types'
import { authApi } from '@/api'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: { email: string; password: string }) => Promise<void>
  register: (data: { firstName: string; lastName: string; email: string; password: string }) => Promise<void>
  logout: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const cached = localStorage.getItem('bw_user')
    if (cached) {
      try {
        return JSON.parse(cached)
      } catch {
        return null
      }
    }
    return null
  })
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const fetchProfile = useCallback(async () => {
    const token = localStorage.getItem('bw_access_token')
    if (!token) {
      setUser(null)
      setIsLoading(false)
      return
    }
    try {
      const profile = await authApi.getProfile()
      setUser(profile)
      localStorage.setItem('bw_user', JSON.stringify(profile))
    } catch {
      setUser(null)
      localStorage.removeItem('bw_user')
      localStorage.removeItem('bw_access_token')
      localStorage.removeItem('bw_refresh_token')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProfile()

    const handleLogoutEvent = () => {
      setUser(null)
    }
    window.addEventListener('auth:logout', handleLogoutEvent)
    return () => window.removeEventListener('auth:logout', handleLogoutEvent)
  }, [fetchProfile])

  const setTokens = (tokens: AuthTokens) => {
    localStorage.setItem('bw_access_token', tokens.accessToken)
    if (tokens.refreshToken) {
      localStorage.setItem('bw_refresh_token', tokens.refreshToken)
    }
  }

  const login = async (credentials: { email: string; password: string }) => {
    const tokens = await authApi.login(credentials)
    setTokens(tokens)
    const profile = await authApi.getProfile()
    setUser(profile)
    localStorage.setItem('bw_user', JSON.stringify(profile))
  }

  const register = async (data: { firstName: string; lastName: string; email: string; password: string }) => {
    const tokens = await authApi.register(data)
    setTokens(tokens)
    const profile = await authApi.getProfile()
    setUser(profile)
    localStorage.setItem('bw_user', JSON.stringify(profile))
  }

  const logout = async () => {
    const refreshToken = localStorage.getItem('bw_refresh_token') || undefined
    try {
      await authApi.logout(refreshToken)
    } catch {
      // ignore
    } finally {
      localStorage.removeItem('bw_access_token')
      localStorage.removeItem('bw_refresh_token')
      localStorage.removeItem('bw_user')
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        refreshProfile: fetchProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
