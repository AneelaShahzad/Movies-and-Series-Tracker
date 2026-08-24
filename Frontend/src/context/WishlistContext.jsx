import { createContext, useContext, useEffect, useState } from "react"
import { useAuth } from "./AuthProvider"

const WishlistContextData = createContext()

export function WishlistProvider({ children }) {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const {token, isAuthenticated} = useAuth()
  const [error, setError] = useState(null)
  

  const getMovies = async () => {
    setLoading(true)
    setError(null)

    try {
      //  await new Promise(resolve => setTimeout(resolve, 1000))
      // const response = await fetch("http://localhost:8000/movies/", {
        const response=await fetch(`${import.meta.env.VITE_API_URL}/movies/`,{
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = await response.json()
      // console.log("API DATA:", data)

      if (!response.ok) {
        setError(data.detail || "Could not load your list.")
        console.log("Server error:", response.status)
        return
      }

      setMovies(data)
    } catch (error) {
      setError("Could not connect to the server.")
      console.log("Could not connect to backend:", error)
    } finally {
      setLoading(false)
    }
  }


  const addMovies = async (movieData) => {
  setLoading(true)
  try {
    const response = await fetch("http://localhost:8000/movies/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(movieData)
    })

    const data = await response.json()

    if (!response.ok) {
      console.log("Server error:", response.status, data)
      return false
    }

    // console.log(data)

    await getMovies()


    return true

  } catch (error) {
    console.log("Could not connect to backend:", error)
    return false

  } finally {
    setLoading(false)
  }
}


const deleteMovie = async (id) => {
  setLoading(true)

  try {
    const response = await fetch(`http://localhost:8000/movies/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    const data = await response.json()

    if (!response.ok) {
      console.log("Server error:", response.status, data)
      return false
    }

    // console.log(data)

    await getMovies()

    return true

  } catch (error) {
    console.log("Could not connect to backend:", error)
    return false

  } finally {
    setLoading(false)
  }
}



const updateMovie = async (id, updatedMovie) => {
  setLoading(true)

  console.log(updateMovie)
  
  const EditedMovie={
    title:updatedMovie.title,
    type:updatedMovie.type,
    status:updatedMovie.status,
    rating:updatedMovie.rating,
    notes:updatedMovie.notes
  }

  try {
    const response = await fetch(`http://localhost:8000/movies/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body:JSON.stringify(EditedMovie)
    })

    const data = await response.json()

    if (!response.ok) {
      console.log("Server error:", response.status, data)
      return false
    }

    // console.log(data)

    await getMovies()

    return true

  } catch (error) {
    console.log("Could not connect to backend:", error)
    return false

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
        error,
        getMovies,
        addMovies,
        deleteMovie,
        updateMovie
      }}
    >
      {children}
    </WishlistContextData.Provider>
  )
}

export function useWishlist() {
  return useContext(WishlistContextData)
}