import { Star } from "lucide-react"

function DashCard(props) {
  return (
    <div className="flex flex-row justify-between items-center
                    gap-3 p-2 sm:p-3
                    border border-white/15 border-l-0 border-r-0">

      <div className="flex flex-col min-w-0">
        <p className="font-bold text-sm sm:text-base text-cream truncate">
          {props.title}
        </p>

        <p className="text-stone flex flex-row items-center text-sm sm:text-base">
          <span className="truncate">{props.type}</span>
          <span className="mx-1">.</span>

          <Star
            size={22}
            className="text-[#E8A33D] mx-1 sm:w-7 sm:h-7"
          />

          <span>{props.rating}</span>
        </p>
      </div>

      <div className="text-stone border border-amber rounded-md
                      px-2 py-1 text-xs sm:text-sm whitespace-nowrap">
        {props.status}
      </div>

    </div>
  )
}

export default DashCard