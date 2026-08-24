import { useState } from "react";
import { useContext } from "react";
import { useWishlist } from "../context/WishlistContext";

function AddModal({ onClose }) {
  const { addMovies, loading } = useWishlist()
  const [title, setTitle] = useState("");
  const [type, setType] = useState("movie");
  const [status, setStatus] = useState("want_to_watch");
  const [rating, setRating] = useState("");
  const [notes, setNotes] = useState("");

  // const {addMovies} = useWishlist()

  const handleSubmit =async (e) => {
    e.preventDefault();

    const movieData = {
      title,
      type,
      status,
      rating: Number(rating),
      notes: notes || null,
    };

    // console.log(movieData);
    const success = await addMovies(movieData)

  if (success) {
    onClose()
  }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-lg bg-[#181310] border border-white/10 rounded-sm p-6 shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-cream font-display text-xl uppercase tracking-wide">
            Add New Movie / Series
          </p>

          <button
            type="button"
            onClick={onClose}
            className="text-stone hover:text-cream text-xl transition-colors"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Title */}
          <div className="mb-4 text-left">
            <label
              htmlFor="title"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2"
            >
              Title
            </label>

            <input
              id="title"
              type="text"
              value={title}
              placeholder="e.g. Ertugrul Ghazi"
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber
                         transition-colors"
            />
          </div>

          {/* Type */}
          <div className="mb-4 text-left">
            <label
              htmlFor="type"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2"
            >
              Type
            </label>

            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber
                         transition-colors"
            >
              <option value="movie">Movie</option>
              <option value="series">Series</option>
            </select>
          </div>

          {/* Status */}
          <div className="mb-4 text-left">
            <label
              htmlFor="status"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2"
            >
              Status
            </label>

            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber
                         transition-colors"
            >
              <option value="want_to_watch">Want to Watch</option>
              <option value="watching">Watching</option>
              <option value="completed">Completed</option>
              <option value="dropped">Dropped</option>
            </select>
          </div>

          {/* Rating */}
          <div className="mb-4 text-left">
            <label
              htmlFor="rating"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2"
            >
              Rating (0-10)
            </label>

            <input
              id="rating"
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={rating}
              placeholder="9.5"
              onChange={(e) => setRating(e.target.value)}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber
                         transition-colors"
            />
          </div>

          {/* Notes */}
          <div className="mb-6 text-left">
            <label
              htmlFor="notes"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2"
            >
              Notes
            </label>

            <textarea
              id="notes"
              name="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What made it worth remembering?"
              rows={5}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber
                         transition-colors resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="border border-white/10 text-stone px-5 py-2.5 rounded-sm
                         text-sm uppercase tracking-wide hover:text-cream
                         transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
               disabled={loading}
              className="bg-amber text-[#181310] font-display uppercase tracking-wide
                         text-[13px] font-medium px-5 py-2.5 rounded-sm
                         hover:bg-[#f0af52] transition-colors"
            >
              {loading ? "Adding..." : "Add Title"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddModal;