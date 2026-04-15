import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { getDashboardPathForRole } from "../utils/roles";

function Navbar() {
  const { currentUser, logout } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-400/20">
            KV
          </div>
          <div>
            <p className="text-sm font-semibold text-white">KodiVault</p>
            <p className="text-xs text-slate-400">Rent deposit escrow demo</p>
          </div>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          {currentUser ? (
            <>
              <NavLink
                to={getDashboardPathForRole(currentUser.role)}
                className={({ isActive }) =>
                  `rounded-full px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                Dashboard
              </NavLink>
              <div className="hidden text-right sm:block">
                <p className="text-sm font-medium text-white">
                  {currentUser.firstName} {currentUser.lastName}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  {currentUser.role}
                </p>
              </div>
              <button type="button" onClick={handleLogout} className="btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `rounded-full px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                Login
              </NavLink>
              <Link to="/register" className="btn-primary">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
