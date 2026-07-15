import { useNavigate } from "react-router-dom";
import {useAuth} from "../../hooks/useAuth";

function Navbar() {
  const navigate = useNavigate();

  const {
    user,
    logout,
  } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      className="
        h-16
        px-6
        flex
        items-center
        justify-between
        bg-[#1A1A2E]
        border-b
        border-[#2A2A40]
      "
    >
      <h1
        className="
          text-xl
          font-bold
          bg-gradient-to-r
          from-purple-400
          to-pink-400
          bg-clip-text
          text-transparent
        "
      >
        StudySphere AI
      </h1>

      <div
        className="
          flex
          items-center
          gap-4
        "
      >
        <span
          className="
            text-zinc-300
          "
        >
          {user?.name}
        </span>

        <button
          onClick={handleLogout}
          className="
            px-4
            py-2
            rounded-lg
            bg-pink-600
            text-white
            hover:bg-pink-700
          "
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;