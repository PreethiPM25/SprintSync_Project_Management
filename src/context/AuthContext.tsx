import React, { createContext, useState, useContext, ReactNode } from 'react'

interface User {
  id: string
  name: string
  email: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  register: (name: string, email: string, password: string) => Promise<void>
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  updateProfile: (name: string, email: string) => Promise<void>
  changePassword: (oldPassword: string, newPassword: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Load user from localStorage on mount
  React.useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))

      // Validation
      if (!email.includes('@')) throw new Error('Invalid email format')
      if (password.length < 8) throw new Error('Password must be at least 8 characters')
      if (!name) throw new Error('Name is required')

      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
      }

      localStorage.setItem('user', JSON.stringify(newUser))
      localStorage.setItem(`password_${email}`, password)
      setUser(newUser)
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))

      const storedPassword = localStorage.getItem(`password_${email}`)
      const storedUser = localStorage.getItem('user')

      if (!storedPassword || storedPassword !== password) {
        throw new Error('Invalid email or password')
      }

      if (!storedUser) {
        throw new Error('User not found')
      }

      setUser(JSON.parse(storedUser))
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const updateProfile = async (name: string, email: string) => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      const updatedUser = { ...user, name, email } as User
      setUser(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser))
    } finally {
      setIsLoading(false)
    }
  }

  const changePassword = async (oldPassword: string, newPassword: string) => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      if (!user) throw new Error('User not found')
      
      const storedPassword = localStorage.getItem(`password_${user.email}`)
      if (storedPassword !== oldPassword) {
        throw new Error('Current password is incorrect')
      }

      if (newPassword.length < 8) {
        throw new Error('New password must be at least 8 characters')
      }

      localStorage.setItem(`password_${user.email}`, newPassword)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, register, login, logout, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
