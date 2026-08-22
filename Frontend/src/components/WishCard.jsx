import { Star } from "lucide-react"
function WishCard(props){
    return <div className="border border-[0.5px] border-amber-500 w-[24%] p-6 mt-2 mb-3">
        <p className="text-cream">{props.title}</p>
        <div><Star className="text-amber"/> <p className="text-[#E8A33D]">{props.rating}</p> <p className="text-green-900">{props.status}</p></div>
        <p className="text-stone">{props.disc}</p>
        <div><button className="text-cream">Edit</button><button className="text-red-900">Delete</button></div>

    </div>
}
export default WishCard