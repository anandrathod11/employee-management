import { Link } from "react-router-dom"

function WelcomeMenu() {
  return (
    <header className="bg-gradient-to-r from-amber-200 via-amber-300 to-amber-400 shadow-lg">
      <nav className="max-w-auto flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md shadow-md">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-amber-500 flex items-center justify-center shadow-lg">
            <span className="text-2xl font-bold text-white">IT</span>
          </div>
          <span className="text-3xl font-extrabold text-amber-900 tracking-wide">InfoTech</span>
        </div>
        <div className="flex space-x-4">
          <Link
            to="/login"
            className="px-5 py-2 bg-gradient-to-r from-red-700 to-red-900 text-white font-semibold shadow hover:from-amber-500 hover:to-amber-600 hover:scale-105 transition-all duration-200 rounded-lg"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-5 py-2 bg-gradient-to-r from-blue-800 to-blue-950 text-white font-semibold shadow hover:from-amber-500 hover:to-amber-600 hover:scale-105 transition-all duration-200 rounded-lg"
          >
            Sign Up
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default WelcomeMenu