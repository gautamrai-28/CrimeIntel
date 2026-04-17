import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, FileText, UserX, TrendingUp,
  Package, Users, Shield, ChevronLeft, ChevronRight,
  LogOut, Badge
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/fir/view", icon: FileText, label: "FIR Management" },
  { to: "/criminal/view", icon: UserX, label: "Criminal Records" },
  { to: "/case/view", icon: TrendingUp, label: "Case Management" },
  { to: "/evidence/view", icon: Package, label: "Evidence" },
  { to: "/personnel/view", icon: Users, label: "Personnel" },
];

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside
      className={`relative flex flex-col h-screen bg-navy-950 border-r border-navy-800 transition-all duration-300 flex-shrink-0 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-navy-800">
        <div className="flex-shrink-0 w-9 h-9 bg-crimson-500 rounded-lg flex items-center justify-center">
          <Shield size={18} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <p className="text-white font-heading font-bold text-lg leading-tight tracking-wide">CRMS</p>
            <p className="text-steel-400 text-[10px] uppercase tracking-widest">Police Portal</p>
          </div>
        )}
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-[68px] w-6 h-6 bg-navy-800 border border-navy-600 rounded-full flex items-center justify-center text-steel-400 hover:text-white hover:border-crimson-500 transition-all z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {!collapsed && (
          <p className="text-steel-400/60 text-[10px] uppercase tracking-widest px-3 mb-2 font-semibold">
            Navigation
          </p>
        )}
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""} ${collapsed ? "justify-center px-2" : ""}`
            }
            title={collapsed ? label : ""}
          >
            <Icon size={17} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User Info */}
      <div className="border-t border-navy-800 p-3">
        {!collapsed ? (
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-navy-700 rounded-full flex items-center justify-center flex-shrink-0">
              <Badge size={14} className="text-crimson-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-semibold truncate">{user?.name}</p>
              <p className="text-steel-400 text-[10px] truncate">{user?.badge}</p>
            </div>
            <button
              onClick={handleLogout}
              title="Logout"
              className="text-steel-400 hover:text-crimson-400 transition-colors p-1"
            >
              <LogOut size={15} />
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogout}
            title="Logout"
            className="w-full flex justify-center text-steel-400 hover:text-crimson-400 transition-colors py-1"
          >
            <LogOut size={17} />
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
