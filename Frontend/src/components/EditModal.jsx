import { useState } from "react";
import { useWishlist } from "../context/WishlistContext";

function EditModal({ movie, onClose }) {
  const [title, setTitle] = useState(movie.title);
  const [type, setType] = useState(movie.type);
  const [status, setStatus] = useState(movie.status);
  const [rating, setRating] = useState(movie.rating);
  const [notes, setNotes] = useState(movie.notes || "");

  const { updateMovie, loading } = useWishlist();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const movieData = {
      title,
      type,
      status,
      rating: Number(rating),
      notes: notes || null,
    };

    const success = await updateMovie(movie.id, movieData);

    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-3 sm:px-4 py-4">

      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto
                   [scrollbar-width:none]
                   [&::-webkit-scrollbar]:hidden
                   bg-[#181310] border border-white/10 rounded-sm
                   p-5 sm:p-6 shadow-xl"
      >

        <div className="flex items-center justify-between mb-5 sm:mb-6">
          <p className="text-cream font-display text-lg sm:text-xl uppercase tracking-wide">
            Edit Movie / Series
          </p>

          <button
            type="button"
            onClick={onClose}
            className="text-stone hover:text-cream text-xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="mb-4">
            <label
              htmlFor="edit-title"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2"
            >
              Title
            </label>

            <input
              id="edit-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="edit-type"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2"
            >
              Type
            </label>

            <select
              id="edit-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber"
            >
              <option value="movie">Movie</option>
              <option value="series">Series</option>
            </select>
          </div>

          <div className="mb-4">
            <label
              htmlFor="edit-status"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2"
            >
              Status
            </label>

            <select
              id="edit-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber"
            >
              <option value="want_to_watch">Want to Watch</option>
              <option value="watching">Watching</option>
              <option value="completed">Completed</option>
              <option value="dropped">Dropped</option>
            </select>
          </div>

          <div className="mb-4">
            <label
              htmlFor="edit-rating"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2"
            >
              Rating (0-10)
            </label>

            <input
              id="edit-rating"
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="edit-notes"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2"
            >
              Notes
            </label>

            <textarea
              id="edit-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={5}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber
                         resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto border border-white/10 text-stone
                         px-5 py-2.5 rounded-sm text-sm uppercase tracking-wide
                         hover:text-cream"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto bg-amber text-[#181310]
                         font-display uppercase tracking-wide text-[13px]
                         font-medium px-5 py-2.5 rounded-sm
                         hover:bg-[#f0af52]
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default EditModal;