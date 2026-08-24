import AddModal from "../components/AddModal";
import WishCard from "../components/WishCard";
import { useWishlist } from "../context/WishlistContext";
import { useState } from "react";

function Wishlist() {

  const { movies, loading, error } = useWishlist();
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      typeFilter === "all" || movie.type === typeFilter;

    return matchesSearch && matchesType;
  });

  if (loading) {
    return (
      <div className="mx-4 sm:mx-[8%] min-h-screen mt-7 text-stone">
        Loading your list...
      </div>
    );
  }

  // if (error) {
  //   return (
  //     <div className="mx-4 sm:mx-[8%] min-h-screen mt-7 text-red-400">
  //       {error}
  //     </div>
  //   );
  // }

  return (
    <div className="mx-4 sm:mx-[8%] min-h-screen mt-7">

      <p className="font-mono text-amber text-[11px] tracking-[0.14em] uppercase">
        {movies.length} Titles
      </p>

      <p className="text-cream text-2xl sm:text-3xl font-display uppercase tracking-wide py-2">
        My List
      </p>

      {/* Search / Filter / Add */}
      <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3 my-6">

        <input
          type="text"
          name="text"
          value={search}
          placeholder="Search your list..."
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:flex-1 text-cream placeholder:text-stone border border-white/10
                     bg-[#241F1A] rounded-sm px-3.5 py-2.5 text-sm outline-none
                     focus:border-amber transition-colors"
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="w-full sm:w-auto text-cream border border-white/10 bg-[#241F1A]
                     rounded-sm px-3.5 py-2.5 text-sm outline-none
                     focus:border-amber transition-colors"
        >
          <option value="all">All types</option>
          <option value="movie">Movies</option>
          <option value="series">Series</option>
        </select>

        <button
          onClick={() => setShowModal(true)}
          className="w-full sm:w-auto bg-amber text-[#181310] font-display uppercase
                     tracking-wide text-[13px] font-medium px-5 py-2.5 rounded-sm
                     whitespace-nowrap hover:bg-[#f0af52] transition-colors"
        >
          + Add Title
        </button>
      </div>

      {/* Cards */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">

        {filteredMovies.length === 0 && (
          <p className="text-stone mt-10">
            No titles found.
          </p>
        )}

        {filteredMovies.map((p) => {
          return (
            <WishCard
              key={p.id}
              id={p.id}
              title={p.title}
              type={p.type}
              status={p.status}
              rating={p.rating}
              notes={p.notes}
            />
          );
        })}

      </div>

      {showModal && (
        <AddModal onClose={() => setShowModal(false)} />
      )}

    </div>
  );
}

export default Wishlist;