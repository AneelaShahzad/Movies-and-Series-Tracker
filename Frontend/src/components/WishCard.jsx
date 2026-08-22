import { Star } from "lucide-react"
function WishCard(){
    return <div className="border border-[0.5px] border-amber-500 w-[24%] p-6 mt-2 mb-3">
        <p className="text-cream">Intersteller</p>
        <div><Star className="text-amber"/> <p className="text-[#E8A33D]">9.5</p> <p className="text-green-900">Completed</p></div>
        <p className="text-stone">Cooper's docking sequence still gives me chills. Rewatch every year.</p>
        <div><button className="text-cream">Edit</button><button className="text-red-900">Delete</button></div>

    </div>
}
export default WishCard