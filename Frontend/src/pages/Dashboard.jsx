import {ArrowBigRight} from 'lucide-react'
import DashCard from '../components/DashCard'
function Dashboard(){
    return <div className=" mx-[10%] min-h-screen mt-7">
        <p className="text-amber text-[15px]">Welcome Back</p>
        <p className="text-cream text-3xl font-bold py-3">Aneela's Wishlist</p>

        <div className="bg-surface flex flex-row gap-0 my-5 py-8 px-4 w-full border border-stone-700">
            <div className="w-1/6 pt-2">
                <p className="text-amber text-3xl">20</p>
                <br/>
                <p className="text-stone">Total</p>
            </div>
            <div className=" w-1/6 pt-2 border border-l-stone-700 border-y-0 border-r-0 pl-2"><p className="text-amber text-3xl">20</p><br/><p className="text-stone">Series</p></div>
            <div className=" w-1/6 pt-2 border border-l-stone-700 border-y-0 border-r-0 pl-2"><p className="text-amber text-3xl">20</p><br/><p className="text-stone">Movies</p></div>
            <div className=" w-1/6 pt-2 border border-l-stone-700 border-y-0 border-r-0 pl-2"><p className="text-amber text-3xl">20</p><br/><p className="text-stone">Completed</p></div>
            <div className=" w-1/6 pt-2 border border-l-stone-700 border-y-0 border-r-0 pl-2"><p className="text-amber text-3xl">20</p><br/><p className="text-stone">Watching</p></div>
            <div className=" w-1/6 pt-2 border border-l-stone-700 border-y-0 border-r-0 pl-2"><p className="text-amber text-3xl">20</p><br/><p className="text-stone">Want to Watch</p></div>
        </div>
        <div className='flex flex-row justify-between my-7'>
            <p className="text-cream font-bold text-1xl">RECENTLY ADDED</p>
            <div className="text-[#E8A33D] font-bold text-1xl flex flex-row">View all <ArrowBigRight/></div>
        </div>

    <DashCard/>


    </div>
}
export default Dashboard