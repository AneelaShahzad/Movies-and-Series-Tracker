import {DotIcon} from 'lucide-react'
import LandingCard from '../components/LandingCard'
import { NavLink } from 'react-router-dom'
function Landing(){
    const arr=[
        {
            num:"01",
            tit:"Log every title",
            desc:"Movie or series, rating, status, and a note on why it stuck with you — or didn't."
        },
        {
            num:"02",
            tit:"See the shape of it",
            desc:"A running count of what's completed, in progress, or still waiting its turn."
        },
        {
            num:"03",
            tit:"Nothing gets lost",
            desc:'No more "wait, what was that show called" three months later.'
        }
    ]
    return <div className="h-full text-[#9A948C] flex flex-col justify-start items-center gap-7 mt-10">
        <div className='text-[#E8A33D] flex flex-row drop-shadow-[0_0_10px_#E8A33D] text-2xl'>
        <DotIcon size={30} className='drop-shadow-[0_0_10px_#E8A33D]' />
        <DotIcon size={30} className='drop-shadow-[0_0_10px_#E8A33D]' />
        <DotIcon size={30}className='drop-shadow-[0_0_10px_#E8A33D]' />
        <DotIcon size={30} className='drop-shadow-[0_0_10px_#E8A33D]' />
        <DotIcon size={30}className='drop-shadow-[0_0_10px_#E8A33D]' />
        <DotIcon size={30} className='drop-shadow-[0_0_10px_#E8A33D]' />
        <DotIcon size={30} className='drop-shadow-[0_0_10px_#E8A33D]' />
        </div>

        <p className='text-[#E8A33D] text-sm'>Personal Watch-list</p>
        <p className='text-5xl font-extrabold'>EVERY TITLE</p>
        <p className='text-[#E8A33D] text-5xl font-extrabold'>WORTH REMEMBERING.</p>

        <p className='text-center'>A quiet ledger for what you've watched, what you're <br/>watching, and the three things you'll forget by next<br/> Tuesday if you don't write them down.</p>

        <div className='flex flex-row gap-3'>
            <button className='bg-[#E8A33D] text-black py-3 px-6 rounded-md'>
                <NavLink to="/login">
                    LOGIN
                </NavLink>
            </button>
            <button className='border border-[#302A24] rounded-md p-3'>
                <NavLink to="/register">
                    CREATE AN ACCOUNT
                </NavLink>
            </button>
        </div>

        <div className='flex flex-row gap-0 p-0 border text-[#3c3b3a] border-[1px]'>
        {arr.map((item)=>{
            return(
            <LandingCard key={item.num} num={item.num} tit={item.tit} desc={item.desc}/>
        )})}
        </div>
        

    </div>
}
export default Landing