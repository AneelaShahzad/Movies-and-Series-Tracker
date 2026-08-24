import { DotIcon } from 'lucide-react'
import LandingCard from '../components/LandingCard'
import { NavLink } from 'react-router-dom'

function Landing() {
  const arr = [
    {
      num: "01",
      tit: "Log every title",
      desc: "Movie or series, rating, status, and a note on why it stuck with you — or didn't."
    },
    {
      num: "02",
      tit: "See the shape of it",
      desc: "A running count of what's completed, in progress, or still waiting its turn."
    },
    {
      num: "03",
      tit: "Nothing gets lost",
      desc: 'No more "wait, what was that show called" three months later.'
    }
  ]

  return (
    <div className="h-full text-[#9A948C] flex flex-col justify-start items-center gap-7 mt-8 sm:mt-10 px-4">

      {/* Dots */}
      <div className="text-[#E8A33D] flex flex-row drop-shadow-[0_0_10px_#E8A33D] text-2xl">
        <DotIcon size={24} className="drop-shadow-[0_0_10px_#E8A33D]" />
        <DotIcon size={24} className="drop-shadow-[0_0_10px_#E8A33D]" />
        <DotIcon size={24} className="drop-shadow-[0_0_10px_#E8A33D]" />
        <DotIcon size={24} className="drop-shadow-[0_0_10px_#E8A33D]" />
        <DotIcon size={24} className="drop-shadow-[0_0_10px_#E8A33D]" />
        <DotIcon size={24} className="drop-shadow-[0_0_10px_#E8A33D]" />
        <DotIcon size={24} className="drop-shadow-[0_0_10px_#E8A33D]" />
      </div>

      <p className="text-[#E8A33D] text-sm">
        Personal Watch-list
      </p>

      <p className="text-4xl sm:text-5xl font-extrabold text-center">
        EVERY TITLE
      </p>

      <p className="text-[#E8A33D] text-4xl sm:text-5xl font-extrabold text-center">
        WORTH REMEMBERING.
      </p>

      <p className="text-center text-sm sm:text-base max-w-2xl leading-relaxed">
        A quiet ledger for what you've watched, what you're
        <br className="hidden sm:block" />
        watching, and the three things you'll forget by next
        <br className="hidden sm:block" />
        Tuesday if you don't write them down.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">

        <button className="bg-[#E8A33D] text-black py-3 px-6 rounded-md w-full sm:w-auto">
          <NavLink to="/login">
            LOGIN
          </NavLink>
        </button>

        <button className="border border-[#302A24] rounded-md py-3 px-6 w-full sm:w-auto">
          <NavLink to="/register">
            CREATE AN ACCOUNT
          </NavLink>
        </button>

      </div>

      {/* Feature cards */}
      <div className="w-full flex flex-col sm:flex-row gap-0 p-0 border text-[#3c3b3a] border-[1px]">
        {arr.map((item) => (
          <LandingCard
            key={item.num}
            num={item.num}
            tit={item.tit}
            desc={item.desc}
          />
        ))}
      </div>

    </div>
  )
}

export default Landing