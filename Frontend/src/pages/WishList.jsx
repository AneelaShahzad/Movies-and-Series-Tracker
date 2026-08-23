import AddModal from "../components/AddModal";
import WishCard from "../components/WishCard";
import { useWishlist } from "../context/WishlistContext";
import { useState } from "react";

function Wishlist() {
  const {movies, loading} = useWishlist()
  const [showModal, setShowModal] = useState(false)

  // if (movies.length===0){
  //   console.log("empty")
  //   return
  // }
  console.log(movies[1])
  // console.log("movie id:", movies[0].id)
  
  if (loading) {
  return <div>Loading...</div>
}

  // function openModal(){
  //   setShowModal(true)
  //   {<AddModal/>}
  // }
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
        <button onClick={()=>{setShowModal(true)}}
          className="bg-amber text-[#181310] font-display uppercase tracking-wide
                     text-[13px] font-medium px-5 py-2.5 rounded-sm whitespace-nowrap
                     hover:bg-[#f0af52] transition-colors"
        >
          + Add Title
        </button>
      </div>

    <div className="flex flex-wrap gap-3 ">
      {movies.map((p,index)=>{
        return(<WishCard key={p.id} id={p.id} title={p.title} type={p.type} status={p.status}
         rating={p.rating} notes={p.notes}  />)
       }) }
    </div>

        {showModal && (
        <AddModal onClose={() => setShowModal(false)} />
      )}

    </div>


  );

}
export default Wishlist;