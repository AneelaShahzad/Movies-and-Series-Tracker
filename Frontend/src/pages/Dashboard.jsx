import { ArrowBigRight } from "lucide-react"
import DashCard from "../components/DashCard"
import { useWishlist } from "../context/WishlistContext"
import { NavLink } from "react-router-dom"

function Dashboard() {
  const { movies, loading, error } = useWishlist()

  const total = movies.length

  const series = movies.filter(
    (movie) => movie.type === "series"
  ).length

  const movieCount = movies.filter(
    (movie) => movie.type === "movie"
  ).length

  const completed = movies.filter(
    (movie) => movie.status === "completed"
  ).length

  const watching = movies.filter(
    (movie) => movie.status === "watching"
  ).length

  const wantToWatch = movies.filter(
    (movie) => movie.status === "want_to_watch"
  ).length

  const recentMovies = movies.slice(-3)

  if (loading) {
    return (
      <div className="mx-4 sm:mx-[10%] min-h-screen mt-7 text-stone">
        Loading your dashboard...
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-4 sm:mx-[10%] min-h-screen mt-7 text-red-400">
        {error}
      </div>
    )
  }

  return (
    <div className="mx-4 sm:mx-[10%] min-h-screen mt-7">

      <p className="text-amber text-[15px]">
        Welcome Back
      </p>

      <p className="text-cream text-2xl sm:text-3xl font-bold py-3">
        Your Wishlist
      </p>

      {/* Stats */}
      <div className="bg-surface grid grid-cols-2 sm:flex sm:flex-row my-5 py-6 sm:py-8 px-4 w-full border border-stone-700">

        <div className="w-full sm:w-1/6 pt-2 pb-4 sm:pb-0">
          <p className="text-amber text-2xl sm:text-3xl">{total}</p>
          <br />
          <p className="text-stone">Total</p>
        </div>

        <div className="w-full sm:w-1/6 pt-2 pb-4 sm:pb-0 sm:border sm:border-l-stone-700 sm:border-y-0 sm:border-r-0 sm:pl-2">
          <p className="text-amber text-2xl sm:text-3xl">{series}</p>
          <br />
          <p className="text-stone">Series</p>
        </div>

        <div className="w-full sm:w-1/6 pt-2 pb-4 sm:pb-0 sm:border sm:border-l-stone-700 sm:border-y-0 sm:border-r-0 sm:pl-2">
          <p className="text-amber text-2xl sm:text-3xl">{movieCount}</p>
          <br />
          <p className="text-stone">Movies</p>
        </div>

        <div className="w-full sm:w-1/6 pt-2 pb-4 sm:pb-0 sm:border sm:border-l-stone-700 sm:border-y-0 sm:border-r-0 sm:pl-2">
          <p className="text-amber text-2xl sm:text-3xl">{completed}</p>
          <br />
          <p className="text-stone">Completed</p>
        </div>

        <div className="w-full sm:w-1/6 pt-2 pb-4 sm:pb-0 sm:border sm:border-l-stone-700 sm:border-y-0 sm:border-r-0 sm:pl-2">
          <p className="text-amber text-2xl sm:text-3xl">{watching}</p>
          <br />
          <p className="text-stone">Watching</p>
        </div>

        <div className="w-full sm:w-1/6 pt-2">
          <p className="text-amber text-2xl sm:text-3xl">{wantToWatch}</p>
          <br />
          <p className="text-stone">Want to Watch</p>
        </div>

      </div>

      {/* Recently added heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between my-7">

        <p className="text-cream font-bold text-base">
          RECENTLY ADDED
        </p>

        <NavLink
          to="/wishlist"
          className="text-[#E8A33D] font-bold text-base flex flex-row items-center"
        >
          View all <ArrowBigRight className="ml-1" />
        </NavLink>

      </div>

      {/* Recent cards */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
        {recentMovies.map((m) => {
          return (
            <DashCard
              key={m.id}
              id={m.id}
              title={m.title}
              type={m.type}
              rating={m.rating}
              status={m.status}
            />
          )
        })}
      </div>

    </div>
  )
}

export default Dashboard