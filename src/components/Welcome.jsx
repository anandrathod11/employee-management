import WelcomeMenu from './WelcomeMenu'
import Footer from './Footer'

function Welcome() {
  return (
    <>  
      <WelcomeMenu />
      <main className="flex-1 bg-gradient-to-br from-purple-100 via-purple-200 to-amber-100 min-h-[70vh] flex flex-col items-center justify-center py-16">
        <div className="max-w-5xl w-full flex flex-col md:flex-row justify-between items-center gap-10 px-6">
          {/* Left Section */}
          <div className="left flex-1 bg-white/80 rounded-2xl shadow-lg p-10 flex flex-col items-center text-center">
            <h2 className="text-5xl font-extrabold text-purple-800 mb-4">Welcome to InfoTech</h2>
            <p className="text-xl text-purple-700 mb-6">
              Manage your employees efficiently and effortlessly.
            </p>
            <img
              src="https://img.icons8.com/color/96/employee-card.png"
              alt="Employee Management"
              className="mx-auto mb-4"
            />
          </div>
          {/* Right Section */}
          <div className="right flex-1 bg-white/80 rounded-2xl shadow-lg p-10 flex flex-col items-center text-center">
            <h3 className="text-3xl font-bold text-amber-700 mb-4">Get Started</h3>
            <p className="text-lg text-amber-800 mb-6">
              Login or sign up to access your dashboard and start managing your team.
            </p>
            <div className="flex space-x-4">
              <a
                href="/login"
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-amber-500 text-white font-semibold shadow hover:from-amber-500 hover:to-purple-600 hover:scale-105 transition-all duration-200"
              >
                Login
              </a>
              <a
                href="/register"
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-amber-700 to-purple-800 text-white font-semibold shadow hover:from-purple-600 hover:to-amber-500 hover:scale-105 transition-all duration-200"
              >
                Sign Up
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default Welcome