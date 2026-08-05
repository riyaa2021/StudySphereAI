import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Navbar() {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${isActive ? "bg-sky-700 text-white" : "text-zinc-300 hover:bg-sky-800 hover:text-white"}`;

  return (
    <nav className="h-16 px-6 flex items-center justify-between bg-gradient-to-r from-[#04202b] to-[#061826] border-b border-[#0f3a52]">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/") }>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-sky-400 to-cyan-400 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 1.343-3 3v6h6v-6c0-1.657-1.343-3-3-3z" />
            </svg>
          </div>

          <div>
            <div className="text-lg font-semibold text-white">StudySphere</div>
            <div className="text-xs text-zinc-400">Focus. Learn. Repeat.</div>
          </div>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-4">
        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>

        <NavLink to="/productivity" className={linkClass}>
          Productivity
        </NavLink>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-3 mr-2">
          <div className="w-8 h-8 rounded-full bg-zinc-700 text-white flex items-center justify-center uppercase">{(user?.name || "U").charAt(0)}</div>
          <div className="text-sm text-zinc-200">{user?.name || "User"}</div>
        </div>

        <button onClick={handleLogout} className="px-3 py-2 rounded-md bg-sky-600 text-white hover:bg-sky-700 transition">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;