function DelConfirmation({ onClose, onConfirm, title, loading }) {
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-sm bg-[#181310] border border-white/10 rounded-sm p-6 shadow-xl">

        <h2 className="text-cream font-display text-xl uppercase tracking-wide mb-3">
          Delete Title?
        </h2>

        <p className="text-stone text-sm leading-relaxed mb-6">
          Are you sure you want to delete{" "}
          <span className="text-cream">{title} </span> ?
          This action cannot be undone.
        </p>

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
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="bg-red-600 text-white px-5 py-2.5 rounded-sm
                       text-sm uppercase tracking-wide hover:bg-red-700
                       transition-colors"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>

      </div>
    </div>
  )
}

export default DelConfirmation