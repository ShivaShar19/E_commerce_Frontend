import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
} from "react-icons/fa";

import { SiGoogleplay, SiAppstore } from "react-icons/si";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              ShopSphere
            </h2>

            <p className="mt-5 text-gray-400 leading-7">
              Your one-stop destination for secure online shopping,
              fast delivery, and premium products.
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-blue-600 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-pink-600 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-sky-500 transition"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-red-600 transition"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              About
            </h3>

            <ul className="space-y-3">
              <li className="hover:text-white cursor-pointer">
                About Us
              </li>

              <li className="hover:text-white cursor-pointer">
                Privacy Policy
              </li>

              <li className="hover:text-white cursor-pointer">
                Terms & Conditions
              </li>

              <li className="hover:text-white cursor-pointer">
                Delivery Information
              </li>

              <li className="hover:text-white cursor-pointer">
                Contact Us
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              My Account
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/login"
                  className="hover:text-white"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/register"
                  className="hover:text-white"
                >
                  Register
                </Link>
              </li>

              <li>
                <Link
                  to="/cart"
                  className="hover:text-white"
                >
                  Cart
                </Link>
              </li>

              <li>
                <Link
                  to="/orders"
                  className="hover:text-white"
                >
                  My Orders
                </Link>
              </li>

              <li>
                <Link
                  to="/profile"
                  className="hover:text-white"
                >
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* App + Payments */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Download App
            </h3>

            <div className="space-y-3">

              <div className="flex items-center gap-3 border border-slate-700 rounded-xl px-4 py-3 hover:border-white transition cursor-pointer">
                <SiAppstore size={24} />
                <div>
                  <p className="text-xs">Download on the</p>
                  <p className="font-semibold">App Store</p>
                </div>
              </div>

              <div className="flex items-center gap-3 border border-slate-700 rounded-xl px-4 py-3 hover:border-white transition cursor-pointer">
                <SiGoogleplay size={24} />
                <div>
                  <p className="text-xs">Get it on</p>
                  <p className="font-semibold">Google Play</p>
                </div>
              </div>

            </div>

            <h4 className="text-white font-medium mt-8 mb-4">
              Secure Payments
            </h4>

            <div className="flex gap-4 text-4xl">
              <FaCcVisa />
              <FaCcMastercard />
              <FaCcAmex />
            </div>
          </div>

        </div>

        <div className="border-t border-slate-700 mt-12 pt-6">
          <p className="text-center text-gray-400">
            © 2026 ShopSphere. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;