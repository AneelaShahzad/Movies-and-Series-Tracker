import { BrowserRouter , Route, Routes} from 'react-router-dom'
import Landing from './pages/Landing'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Wishlist from './pages/WishList'
import Navbar from './components/Navbar'
import { useEffect } from 'react'
import AddModal from './components/AddModal'
import ProtectedRoute from "./components/ProtectedRoute"

function App() {

  return (
    <div className="bg-[#14110F] min-h-screen">
      <Navbar />

        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" 
          element={<ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>} 
          />
          <Route path="/wishlist" 
          element={<ProtectedRoute>
                    <Wishlist />
                  </ProtectedRoute>} 
          />
        </Routes>
    </div>
  )
}
export default App