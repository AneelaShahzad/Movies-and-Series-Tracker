import { createContext, useContext, useEffect, useState } from "react"
import { useAuth } from "./AuthProvider"

const WishlistContextData = createContext()

export function WishlistProvider({ children }) {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const {token, isAuthenticated} = useAuth()
  

  const getMovies = async () => {
    // const token = localStorage.getItem("access_token")
    setLoading(true)

    try {
      const response = await fetch("http://localhost:8000/movies/", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        console.log("Server error:", response.status)
        return
      }

      setMovies(data)
    } catch (error) {
      console.log("Could not connect to backend:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isAuthenticated){
    getMovies()}
    else setMovies([])
  }, [token, isAuthenticated])

  return (
    <WishlistContextData.Provider
      value={{
        movies,
        loading,
        getMovies
      }}
    >
      {children}
    </WishlistContextData.Provider>
  )
}

export function useWishlist() {
  return useContext(WishlistContextData)
}