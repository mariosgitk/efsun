export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white p-10 mt-10 grid gap-6">
      <div className="grid md:grid-cols-3 gap-6 items-start">
        {/* About */}
        <div className="grid gap-2">
          <h3 className="font-bold">Efsun</h3>
          <p className="text-sm text-gray-400">
            Agricultural technical consulting services for modern farming
            solutions.
          </p>
        </div>

        {/* Links */}
        <div className="grid gap-2 text-sm">
          <h3 className="font-bold">Links</h3>
          <a href="/" className="text-gray-400 hover:text-white">
            Home
          </a>
          <a href="/about" className="text-gray-400 hover:text-white">
            About
          </a>
          <a href="/services" className="text-gray-400 hover:text-white">
            Services
          </a>
          <a href="/contact" className="text-gray-400 hover:text-white">
            Contact
          </a>
        </div>

        {/* Contact */}
        <div className="grid gap-2 text-sm">
          <h3 className="font-bold">Contact</h3>
          <p className="text-gray-400">info@efsun-agro.com</p>
          <p className="text-gray-400">Greece</p>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Efsun . All rights reserved.
      </div>
    </footer>
  );
}
