import { NavLink } from "react-router-dom"
function Navbar(){
    return<div className="bg-[#0D0B09] h-[20%] border-b border-gray-800 text-yellow-100 p-5">
        <ul className="flex flex-row justify-evenly">

        <li><NavLink to="/" className={({ isActive }) => isActive
            ? "text-amber-500 border-b-2 border-amber-500"
            : "text-yellow-100"}>LANDING
            </NavLink></li>
        
        <li><NavLink to="/login" className={({ isActive }) => isActive
            ? "text-amber-500 border-b-2 border-amber-500"
            : "text-yellow-100"}>LOGIN
            </NavLink></li>

        <li><NavLink to="/register" className={({ isActive }) => isActive
            ? "text-amber-500 border-b-2 border-amber-500"
            : "text-yellow-100"}>REGISTER
            </NavLink></li>

        <li><NavLink to="/dashboard" className={({ isActive }) => isActive
            ? "text-amber-500 border-b-2 border-amber-500"
            : "text-yellow-100"}>DASHBOARD
            </NavLink></li>

        <li><NavLink to="/wishlist" className={({ isActive }) => isActive
            ? "text-amber-500 border-b-2 border-amber-500"
            : "text-yellow-100"}>MY LIST
            </NavLink></li>

        </ul>

    </div>
}
export default Navbar