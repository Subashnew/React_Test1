import React from "react";

function Header() {
  return (
    <>
    <header className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-5 py-5 flex justify-between items-center">

        {/* Logo */}
        <a href="#home" className="text-3xl font-bold text-gray-900">
          <img src="https://lerntix-html.vercel.app/assets/img/logo.svg" alt="" />
          {/* Lern<span className="text-purple-600">tix.</span> */}
        </a>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-gray-700">

          <a href="#home" className="hover:text-purple-600">Home</a>
          <a href="#courses" className="hover:text-purple-600">Courses</a>
          <a href="#about" className="hover:text-purple-600">Pages</a>
          <a href="#ai-tutor" className="hover:text-purple-600">AI Tutor</a>
          <a href="#blog" className="hover:text-purple-600">Blog</a>
          <a href="#shop" className="hover:text-purple-600">Shop</a>
          <a href="#contact" className="hover:text-purple-600">Contact</a>

        </nav>

        {/* Buttons */}
        <div className="flex items-center gap-4">

          <a href="#login" className="hidden sm:block text-sm font-semibold text-gray-700 hover:text-purple-600">
            Login
          </a>

          <a
            href="#courses"
            className="bg-purple-600 text-white px-5 py-3 rounded-full text-sm font-semibold hover:bg-purple-700 transition"
          >
            Get Started
          </a>

        </div>

      </div>
    </header>
   </>
  );
}

export default Header;
