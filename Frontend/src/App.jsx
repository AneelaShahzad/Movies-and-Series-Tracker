import { BrowserRouter , Route, Routes} from 'react-router-dom'
import Landing from './pages/Landing'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Wishlist from './pages/WishList'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="bg-[#14110F] min-h-screen">
      <Navbar />



        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </Routes>
    </div>
  )
}
export default App