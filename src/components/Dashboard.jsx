import React from 'react'
import Footer from './Footer'
import WelcomeMenu from './WelcomeMenu'
import { Link } from "react-router-dom"

function Dashboard() {
    const name = 'Anand';
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-100 via-amber-200 to-amber-300">
            {/* Top Navigation */}
            <header>
                <nav className="w-full bg-white/90 shadow flex items-center justify-between px-8 py-4">
                    <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-amber-500 flex items-center justify-center shadow-lg">
                            <span className="text-2xl font-bold text-white">IT</span>
                        </div>
                        <span className="text-3xl font-extrabold text-amber-900 tracking-wide">InfoTech</span>
                    </div>
                    <div className="flex space-x-4">

                        <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-red-700 to-red-900 text-white font-semibold shadow hover:from-amber-500 hover:to-amber-600 transition-all duration-200">
                            Logout
                        </button>
                    </div>
                </nav>
            </header>

            {/* Main Content */}
            <div className="flex flex-1">
                {/* Left Fixed Navigation */}
                <aside className="hidden md:flex flex-col bg-white/90 shadow-lg w-64 min-h-full py-10 px-6 space-y-6 fixed left-0 top-0 mt-[80px]">
                    <Link
                        to="/dashboard"
                        className="text-lg font-semibold text-amber-900 hover:text-amber-600 transition"
                    >
                        Dashboard
                    </Link>
                    <Link
                        to="/employees"
                        className="text-lg font-semibold text-amber-900 hover:text-amber-600 transition"
                    >
                        Show All Employees
                    </Link>
                    <Link
                        to="/add-employee"
                        className="text-lg font-semibold text-amber-900 hover:text-amber-600 transition"
                    >
                        Add Employee
                    </Link>
                </aside>

                {/* Dashboard Card */}
                <main className="flex-1 flex justify-center items-center ml-0 md:ml-64 py-16">
                    <div className="bg-white shadow-2xl rounded-2xl px-10 py-10 w-full max-w-md flex flex-col items-center">
                       <h1 className='font-semibold text-3xl text-amber-950'>hi welcome : <span className=''>Anand</span></h1> 
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    )
}

export default Dashboard