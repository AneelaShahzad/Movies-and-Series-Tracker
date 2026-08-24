import { NavLink } from "react-router-dom"
import { useAuth } from "../context/AuthProvider"

function Navbar() {
  const { isAuthenticated, logout } = useAuth()

  const navStyle = ({ isActive }) =>
    isActive
      ? "text-amber-500 border-b-2 border-amber-500"
      : "text-yellow-100"

  return (
    <div className="bg-[#0D0B09] border-b border-gray-800 text-yellow-100 px-4 py-4 sm:p-5">

      <ul className="flex flex-row flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:justify-evenly sm:gap-0">

        <li>
          <NavLink to="/" className={navStyle}>
            LANDING
          </NavLink>
        </li>

        {!isAuthenticated ? (
          <>
            <li>
              <NavLink to="/login" className={navStyle}>
                LOGIN
              </NavLink>
            </li>

            <li>
              <NavLink to="/register" className={navStyle}>
                REGISTER
              </NavLink>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to="/dashboard" className={navStyle}>
                DASHBOARD
              </NavLink>
            </li>

            <li>
              <NavLink to="/wishlist" className={navStyle}>
                MY LIST
              </NavLink>
            </li>

            <li>
              <button
                onClick={logout}
                className="text-yellow-100 hover:text-amber-500 transition-colors"
              >
                LOGOUT
              </button>
            </li>
          </>
        )}

      </ul>
    </div>
  )
}

export default Navbar