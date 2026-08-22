import { createContext, useContext, useState } from "react"

const AuthContextData = createContext()

function AuthProvider({children}){

    const [token, setToken] = useState(localStorage.getItem("access_token"))

    const login = (accessToken) => {
    localStorage.setItem("access_token", accessToken)
    setToken(accessToken)}

    const logout = () => {
    localStorage.removeItem("access_token")
    setToken(null)}

    const isAuthenticated = !!token

  return (
    <AuthContextData.Provider
      value={{
        token,
        login,
        logout,
        isAuthenticated
      }}
    >
      {children}
    </AuthContextData.Provider>
  )
}
export default AuthProvider
export function useAuth() {
  return useContext(AuthContextData)
}