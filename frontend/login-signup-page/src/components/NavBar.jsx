import { NavLink, useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("userDetails"));

  const logout = () => {
    localStorage.removeItem("userDetails");
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 text-white shadow-md sticky-top">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="text-xl font-bold tracking-wide text-white">
          BuyNest
        </NavLink>

        {/* Menu */}
        <div className="flex items-center gap-6">
          <NavLink
            to="/"
            className="hover:text-yellow-400 transition duration-200"
          >
            Home
          </NavLink>

          {!user && (
            <>
              <NavLink
                to="/login"
                className="hover:text-yellow-400 transition duration-200"
              >
                Login
              </NavLink>

              <NavLink
                to="/signup"
                className="bg-blue-500 px-4 py-1.5 rounded-md hover:bg-blue-600 transition"
              >
                Signup
              </NavLink>
            </>
          )}

          {user && (
            <>
              <span className="text-yellow-400 font-medium">
                Hello, {user.name}
              </span>

              <button
                onClick={logout}
                className="bg-red-500 px-4 py-1.5 rounded-md hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
