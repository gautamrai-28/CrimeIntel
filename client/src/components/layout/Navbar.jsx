import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Bell, LogOut, ChevronDown, UserCircle, Shield } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const routeTitles = {
  "/dashboard": "Dashboard Overview",
  "/fir/view": "FIR Management",
  "/fir/add": "Register New FIR",
  "/fir/edit": "Edit FIR",
  "/criminal/view": "Criminal Records",
  "/criminal/add": "Add Criminal",
  "/case/progress": "Case Progress",
  "/case/update": "Update Case",
  "/evidence/view": "Evidence Management",
  "/evidence/add": "Add Evidence",
  "/personnel/view": "Personnel Directory",
  "/personnel/add": "Add Personnel",
};

const Navbar = () => {
  const [dropOpen, setDropOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const title = routeTitles[location.pathname] || "Dashboard";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="h-14 flex items-center justify-between px-6 bg-navy-950 border-b border-navy-800 flex-shrink-0">
      {/* Page title */}
      <div className="flex items-center gap-2">
        <Shield size={14} className="text-crimson-500" />
        <h1 className="text-white font-heading font-semibold text-lg tracking-wide">{title}</h1>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <button className="relative text-steel-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-navy-800">
          <Bell size={17} />
          <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-crimson-500 rounded-full"></span>
        </button>

        {/* Profile dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropOpen(!dropOpen)}
            className="flex items-center gap-2 bg-navy-900 border border-navy-700 hover:border-navy-600 px-3 py-1.5 rounded-lg transition-all"
          >
            <div className="w-6 h-6 bg-crimson-500/20 rounded-full flex items-center justify-center">
              <UserCircle size={14} className="text-crimson-400" />
            </div>
            <span className="text-steel-300 text-sm font-medium hidden sm:block">{user?.name?.split(" ")[0]}</span>
            <ChevronDown size={12} className={`text-steel-400 transition-transform ${dropOpen ? "rotate-180" : ""}`} />
          </button>

          {dropOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 bg-navy-900 border border-navy-700 rounded-xl shadow-2xl z-50 overflow-hidden">
              <div className="px-4 py-3 border-b border-navy-800">
                <p className="text-white text-sm font-semibold">{user?.name}</p>
                <p className="text-steel-400 text-xs mt-0.5">{user?.email}</p>
                <span className="inline-block mt-1.5 text-[10px] bg-crimson-500/20 text-crimson-400 px-2 py-0.5 rounded-full font-semibold">
                  {user?.role}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-4 py-3 text-sm text-crimson-400 hover:bg-crimson-500/10 transition-colors"
              >
                <LogOut size={14} />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
