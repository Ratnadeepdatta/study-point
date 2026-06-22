export default function Header() {
  return (
    <header className="bg-[#fff7ed] shadow">
      <div className="max-w-7xl mx-auto px-4 py-4">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <h1 className="text-2xl font-bold">
            For Kannada
          </h1>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-6">
            <a href="/" className="hover:text-blue-600">
              Home
            </a>

            <a href="/about" className="hover:text-blue-600">
              About
            </a>

            <a href="/blogs" className="hover:text-blue-600">
              Blog
            </a>

            <a href="/contact" className="hover:text-blue-600">
              Contact
            </a>
          </nav>

        </div>

      </div>
    </header>
  );
}