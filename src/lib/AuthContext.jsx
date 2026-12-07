import { createContext, useContext, useMemo, useState } from 'react'
import { getUser, signIn, signOut, signUp } from './auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getUser())

  const value = useMemo(
    () => ({
      user,
      login(email, password) {
        setUser(signIn(email, password))
      },
      register(email, password, name) {
        setUser(signUp(email, password, name))
      },
      logout() {
        signOut()
        setUser(null)
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth 必须放在 <AuthProvider> 里面用')
  return ctx
}