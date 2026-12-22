import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="bg-[#171329] text-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Logo */}
            <div>
              <img
                src="https://lerntix-html.vercel.app/assets/img/logo-footer.svg"
                alt=""
              />

              <p className="text-gray-400 text-sm leading-7 mb-6">
                Unlock your potential with next-gen learning. AI-powered
                courses, certificates, and a thriving community.
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                <a
                  href="#facebook"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-600"
                >
                  f
                </a>

                <a
                  href="#twitter"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-600"
                >
                  𝕏
                </a>

                <a
                  href="#instagram"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-600"
                >
                  ◎
                </a>

                <a
                  href="#youtube"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-600"
                >
                  ▶
                </a>
              </div>
            </div>

            {/* Explore */}
            <div>
              <h3 className="text-lg font-bold mb-6">Explore</h3>

              <ul className="space-y-4 text-sm text-gray-400">
                <li>
                  <a href="#about" className="hover:text-purple-400">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#careers" className="hover:text-purple-400">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#mentors" className="hover:text-purple-400">
                    Instructors
                  </a>
                </li>
                <li>
                  <a href="#events" className="hover:text-purple-400">
                    Events
                  </a>
                </li>
                <li>
                  <a href="#blog" className="hover:text-purple-400">
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-bold mb-6">Support</h3>

              <ul className="space-y-4 text-sm text-gray-400">
                <li>
                  <a href="#help" className="hover:text-purple-400">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-purple-400">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-purple-400">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#community" className="hover:text-purple-400">
                    Community
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-purple-400">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/10 mt-14 pt-7 flex flex-col md:flex-row justify-between items-center gap-5">
            <p className="text-sm text-gray-400 text-center">
              © 2026 Lerntix. All rights reserved by Laralink.
            </p>

            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#privacy" className="hover:text-purple-400">
                Privacy Policy
              </a>

              <a href="#terms" className="hover:text-purple-400">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
