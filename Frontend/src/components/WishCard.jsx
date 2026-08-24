import { Star } from "lucide-react"
import { useState, useContext } from "react"
import DelConfirmation from "./DelConfirmation"
import { useWishlist } from "../context/WishlistContext"
import EditModal from "./EditModal"

function WishCard(props){
    const [isDelModal,setDelModal]=useState(false)
    const {deleteMovie} = useWishlist()
    const [isEditModal, setIsEditModal]=useState(false)
    // const [statusColor,setStatusColor]=useState("")

    // console.log("movie id:", props.id)

    const handleDelete = async () => {
        const success = await deleteMovie(props.id)
        if (success) {
        setDelModal(false)
        }
    }

    // const handleEdit = ()=>{


    // }
    let statusColor = ""

    if (props.status === "completed")
        statusColor = "text-green-900"

    if (props.status === "dropped")
        statusColor = "text-red-900"

    if (props.status === "watching")
        statusColor = "text-amber"

    if (props.status === "want_to_watch")
        statusColor = "text-blue-500"


    return <div className="border border-[0.5px] border-amber-500 w-[24%] p-5 mt-2 mb-3">
        <p className="text-cream">{props.title}</p>

        <div className="flex flex-row py-1">
            <Star className="text-amber"/> 
            <p className="text-[#E8A33D]">{props.rating}</p> 
        </div>
        <div><p className={`${statusColor} py-1`}>{props.status}</p></div>
        <div><p className="text-stone">{props.disc}</p></div>

        <div className="flex flex-row py-3 gap-2">
            <button onClick={()=>{setIsEditModal(true)}} className="text-cream border border-red rounded-md p-1 px-2">Edit</button>
            <button onClick={()=>{setDelModal(true)}}  className="text-red-900 border border-red-900 rounded-md p-1 px-2">Delete</button>
        </div>

        {isDelModal && (
        <DelConfirmation onClose={() => setDelModal(false)} title={props.title} onConfirm={handleDelete} />
      )}

      {isEditModal && (
        <EditModal onClose={() => setIsEditModal(false)} movie={props} />
      )}

    </div>
}
export default WishCard