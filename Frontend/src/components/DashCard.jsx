import { Star } from "lucide-react"

function DashCard(props){
    return <div className="flex flex-row justify-between items-center p-2 border border-white/15 border-l-0 border-r-0">
        <div className=" flex flex-col">
            <p className="font-bold text-1xl text-cream">{props.title}</p>
            <p className="text-stone flex flex-row items-center">{props.type} . <Star size={40} className="text-[#E8A33D] px-2"/> {props.rating}</p>
        </div>
        <div className="text-stone border border-amber rounded-md p-1">{props.status}</div>
    </div>
}
export default DashCard