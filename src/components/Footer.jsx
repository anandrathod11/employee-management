function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 py-6 mt-auto shadow-inner">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between px-6">
        <span className="text-lg text-white font-semibold">
          © {new Date().getFullYear()} InfoTech. All rights reserved.
        </span>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <a
            href="mailto:support@infotech.com"
            className="text-white hover:text-amber-900 transition"
          >
            Contact
          </a>
          <a
            href="#"
            className="text-white hover:text-amber-900 transition"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer