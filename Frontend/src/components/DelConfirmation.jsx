function DelConfirmation({ onClose, onConfirm, title, loading }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-3 sm:px-4">

      <div className="w-full max-w-sm max-h-[90vh] overflow-y-auto
                      bg-[#181310] border border-white/10 rounded-sm
                      p-5 sm:p-6 shadow-xl">

        <h2 className="text-cream font-display text-lg sm:text-xl uppercase tracking-wide mb-3">
          Delete Title?
        </h2>

        <p className="text-stone text-sm leading-relaxed mb-6">
          Are you sure you want to delete{" "}
          <span className="text-cream">{title}</span>?
          This action cannot be undone.
        </p>

        <div className="flex flex-col sm:flex-row justify-end gap-3">

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto border border-white/10 text-stone
                       px-5 py-2.5 rounded-sm text-sm uppercase tracking-wide
                       hover:text-cream transition-colors"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="w-full sm:w-auto bg-red-600 text-white
                       px-5 py-2.5 rounded-sm text-sm uppercase tracking-wide
                       hover:bg-red-700 transition-colors
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>

        </div>

      </div>
    </div>
  )
}

export default DelConfirmation