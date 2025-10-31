import { Link } from "react-router-dom";

function Register() {
    const handleSubmit = (e) => {   
        e.preventDefault();
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-100 via-amber-200 to-amber-300">
            <form onSubmit={handleSubmit} className="bg-white shadow-2xl rounded-2xl px-10 py-10 w-full max-w-md flex flex-col items-center">
                {/* Logo or Avatar */}
                <div className="mb-6">
                    <div className="w-20 h-20 rounded-full bg-amber-400 flex items-center justify-center shadow-lg">
                        <span className="text-4xl font-bold text-white">EM</span>
                    </div>
                </div>
                <h1 className="text-3xl font-bold text-amber-900 mb-8">Sign Up</h1>
                <div className="w-full mb-6">
                    <label htmlFor="username" className="block text-lg font-semibold text-amber-900 mb-2">Username</label>
                    <input
                        type="text"
                        id="username"
                        className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 text-amber-900 bg-amber-50"
                        placeholder="Enter your username"
                        required
                    />
                </div>
                <div className="w-full mb-6">
                    <label htmlFor="email" className="block text-lg font-semibold text-amber-900 mb-2">Email</label>
                    <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 text-amber-900 bg-amber-50"
                        placeholder="Enter your email"
                        required
                    />
                </div>
                <div className="w-full mb-6">
                    <label htmlFor="password" className="block text-lg font-semibold text-amber-900 mb-2">Password</label>
                    <input
                        type="password"
                        id="password"
                        className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 text-amber-900 bg-amber-50"
                        placeholder="Enter your password"
                        required
                    />
                </div>
                <div className="w-full mb-6">
                    <label htmlFor="confirmPassword" className="block text-lg font-semibold text-amber-900 mb-2">Confirm Password</label>
                    <input
                        type="password"
                        id="confirmPassword"
                        className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 text-amber-900 bg-amber-50"
                        placeholder="Confirm your password"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white text-lg font-bold rounded-lg shadow-md transition duration-200"
                >
                    Sign Up
                </button>
                <div className="mt-6 text-center">
                    <span className="text-amber-900 text-base">Already have an account?</span>
                    <Link to="/login" className="ml-2 text-amber-600 font-semibold underline hover:text-amber-800 transition">Login here</Link>
                </div>
            </form>
        </div>
    )
}

export default Register;