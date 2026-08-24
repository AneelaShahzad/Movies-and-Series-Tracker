import { Star } from "lucide-react"
import { useState } from "react"
import DelConfirmation from "./DelConfirmation"
import { useWishlist } from "../context/WishlistContext"
import EditModal from "./EditModal"

function WishCard(props) {
  const [isDelModal, setDelModal] = useState(false)
  const [isEditModal, setIsEditModal] = useState(false)

  const { deleteMovie, loading } = useWishlist()

  const handleDelete = async () => {
    const success = await deleteMovie(props.id)

    if (success) {
      setDelModal(false)
    }
  }

  let statusColor = ""

  if (props.status === "completed")
    statusColor = "text-green-900"

  if (props.status === "dropped")
    statusColor = "text-red-900"

  if (props.status === "watching")
    statusColor = "text-amber"

  if (props.status === "want_to_watch")
    statusColor = "text-blue-500"

  return (
    <div className="border border-[0.5px] border-amber-500
                    w-full sm:w-[48%]
                    p-4 sm:p-5
                    mt-2 mb-3
                    rounded-sm">

      <p className="text-cream text-base sm:text-lg break-words">
        {props.title}
      </p>

      <div className="flex flex-row items-center py-1">
        <Star className="text-amber w-4 h-4 sm:w-5 sm:h-5" />
        <p className="text-[#E8A33D] ml-1">
          {props.rating}
        </p>
      </div>

      <div>
        <p className={`${statusColor} py-1 text-sm sm:text-base`}>
          {props.status}
        </p>
      </div>

      <div>
        <p className="text-stone text-sm leading-relaxed break-words">
          {props.notes}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row py-3 gap-2">
        <button
          onClick={() => setIsEditModal(true)}
          className="w-full sm:w-auto text-cream border border-red rounded-md
                     p-2 px-3 text-sm"
        >
          Edit
        </button>

        <button
          onClick={() => setDelModal(true)}
          className="w-full sm:w-auto text-red-900 border border-red-900
                     rounded-md p-2 px-3 text-sm"
        >
          Delete
        </button>
      </div>

      {isDelModal && (
        <DelConfirmation
          onClose={() => setDelModal(false)}
          title={props.title}
          onConfirm={handleDelete}
          loading={loading}
        />
      )}

      {isEditModal && (
        <EditModal
          onClose={() => setIsEditModal(false)}
          movie={props}
        />
      )}

    </div>
  )
}

export default WishCard