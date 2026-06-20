import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUserCircle } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [keyword, setKeyword] = useState("");

  const dropdownRef = useRef(null);

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/login");
    window.location.reload();
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (keyword.trim()) {
      navigate(`/?search=${keyword}`);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <nav className="bg-white shadow-md border-b sticky top-0 z-50 mb-4">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          ShopSphere
        </Link>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="flex w-full max-w-lg mx-8"
        >
          <input
            type="text"
            placeholder="Search products..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="flex-1 border border-gray-300 px-4 py-2 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-r-lg"
          >
            🔍
          </button>
        </form>

        {/* Right Side */}
        <div className="flex items-center gap-6">

          <Link
            to="/"
            className="hover:text-blue-600 transition"
          >
            Home
          </Link>

          <Link
            to="/orders"
            className="hover:text-blue-600 transition"
          >
            Orders
          </Link>

          <Link
            to="/cart"
            className="flex items-center gap-2 hover:text-blue-600 transition"
          >
            <FaShoppingCart size={20} />
            Cart
          </Link>

          {!token ? (
            <Link
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              Login
            </Link>
          ) : (
            <div
              className="relative"
              ref={dropdownRef}
            >

              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-3 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200"
              >
                <FaUserCircle
                  size={24}
                  className="text-blue-600"
                />

                <div className="flex flex-col items-start leading-tight">
                  <span className="text-xs text-gray-500">
                    Welcome
                  </span>

                  <span className="font-semibold text-sm">
                    {localStorage.getItem("name")}
                  </span>
                </div>

                <span className="text-xs">▼</span>
              </button>

              {open && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">

                  <div className="px-5= py-1 bg-linear-to-r from-blue-600 to-indigo-600 text-white">
                    <p className="text-sm opacity-90">
                      Signed In
                    </p>

                    <p className="font-semibold">
                      ShopSphere Account
                    </p>
                  </div>

                  <Link
                    to="/profile"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-blue-50 transition"
                  >
                    👤 <span>Profile</span>
                  </Link>

                  <Link
                    to="/orders"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-blue-50 transition"
                  >
                    📦 <span>My Orders</span>
                  </Link>

                  {role === "ADMIN" && (
                    <Link
                      to="/admin"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-5 py-3 hover:bg-blue-50 transition"
                    >
                      🛠️ <span>Admin Dashboard</span>
                    </Link>
                  )}

                  <div className="border-t"></div>

                  <button
                    onClick={logout}
                    className="w-full text-left flex items-center gap-3 px-5 py-3 text-red-500 hover:bg-red-50 transition"
                  >
                    🚪 <span>Logout</span>
                  </button>

                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;