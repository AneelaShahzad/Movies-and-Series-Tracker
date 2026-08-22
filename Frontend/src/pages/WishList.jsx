import WishCard from "../components/WishCard";
import { useEffect } from "react";
import { useAuth } from "../context/AuthProvider";
import { useWishlist } from "../context/WishlistContext";

function Wishlist() {
// const { token, isAuthenticated } = useAuth()
// console.log(token)
// console.log(isAuthenticated)
  const {movies, loading} = useWishlist()
  // console.log("movies:", movies)
  // console.log("loading:", loading)

  if (movies.length==0){
    console.log("empty")
    return
  }

  console.log(movies[1])
  


  return (
    <div className=" mx-[8%] min-h-screen mt-7">
      <p className="font-mono text-amber text-[11px] tracking-[0.14em] uppercase">
        24 Titles
      </p>
      <p className="text-cream text-3xl font-display uppercase tracking-wide py-2">
        My List
      </p>

      <div className="w-full flex flex-row items-center gap-3 my-6">
        <input
          type="text"
          name="text"
          placeholder="Search your list..."
          className="flex-1 text-cream placeholder:text-stone border border-white/10
                     bg-[#241F1A] rounded-sm px-3.5 py-2.5 text-sm outline-none
                     focus:border-amber transition-colors"
        />
        <select
          className="text-cream border border-white/10 bg-[#241F1A] rounded-sm
                     px-3.5 py-2.5 text-sm outline-none focus:border-amber transition-colors"
        >
          <option value="All types">All types</option>
          <option value="Movies">Movies</option>
          <option value="Series">Series</option>
        </select>
        <button
          className="bg-amber text-[#181310] font-display uppercase tracking-wide
                     text-[13px] font-medium px-5 py-2.5 rounded-sm whitespace-nowrap
                     hover:bg-[#f0af52] transition-colors"
        >
          + Add Title
        </button>
      </div>

    <div className="flex flex-wrap gap-3 ">
      {movies.map((p,index)=>{
        return(<WishCard key={index} title={p.title} type={p.type} status={p.status}
         rating={p.rating} notes={p.notes}  />)
       }) }
    </div>


    </div>
  );
}
export default Wishlist;