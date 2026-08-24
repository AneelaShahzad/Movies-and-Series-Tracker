function LandingCard(props) {
  return (
    <div className="text-white w-full sm:w-1/3 p-4 sm:p-5 border border-[#242423]">
      <p className="text-[#E8A33D] text-sm py-2">
        {props.num}
      </p>

      <p className="text-[#d4d0ca] font-bold text-md py-2">
        {props.tit}
      </p>

      <p className="text-[#9A948C] text-sm sm:text-base py-2 leading-relaxed">
        {props.desc}
      </p>
    </div>
  )
}

export default LandingCard