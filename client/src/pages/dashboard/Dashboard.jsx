import { FileText, UserX, TrendingUp, Users, ArrowUpRight, FileCheck, Package, AlertTriangle } from "lucide-react";
import { dashboardStats } from "../../data/mockData";
import { useNavigate } from "react-router-dom";

const StatCard = ({ label, value, icon: Icon, color, change, to }) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(to)}
      className="card cursor-pointer hover:border-navy-600 transition-all group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={20} className="text-white" />
        </div>
        <ArrowUpRight size={15} className="text-steel-400 group-hover:text-white transition-colors" />
      </div>
      <p className="text-3xl font-heading font-bold text-white">{value.toLocaleString()}</p>
      <p className="text-steel-400 text-sm mt-0.5">{label}</p>
      {change && (
        <p className="text-emerald-400 text-xs mt-2 font-medium">↑ {change} this month</p>
      )}
    </div>
  );
};

const activityIcons = {
  fir: <FileText size={14} className="text-blue-400" />,
  arrest: <UserX size={14} className="text-crimson-400" />,
  evidence: <Package size={14} className="text-amber-400" />,
  closed: <FileCheck size={14} className="text-emerald-400" />,
  personnel: <Users size={14} className="text-purple-400" />,
};

const Dashboard = () => {
  const { totalFIRs, totalCriminals, activeCases, personnelCount, recentActivity } = dashboardStats;

  return (
    <div className="space-y-6">
      {/* Alert banner */}
      <div className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/30 rounded-xl px-5 py-3.5">
        <AlertTriangle size={16} className="text-amber-400 flex-shrink-0" />
        <p className="text-amber-300 text-sm">
          <span className="font-semibold">3 cases require immediate attention</span> — Review pending FIRs before EOD.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total FIRs" value={totalFIRs} icon={FileText} color="bg-blue-600" change="12" to="/fir/view" />
        <StatCard label="Total Criminals" value={totalCriminals} icon={UserX} color="bg-crimson-500" change="4" to="/criminal/view" />
        <StatCard label="Active Cases" value={activeCases} icon={TrendingUp} color="bg-amber-500" to="/case/progress" />
        <StatCard label="Personnel" value={personnelCount} icon={Users} color="bg-purple-600" change="2" to="/personnel/view" />
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Activity */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-heading font-semibold text-lg text-white">Recent Activity</h3>
            <span className="text-[10px] text-steel-400 bg-navy-800 px-2.5 py-1 rounded-full border border-navy-700">
              Last 7 days
            </span>
          </div>
          <div className="space-y-1">
            {recentActivity.map((item) => (
              <div key={item.id} className="flex items-start gap-3 py-3 border-b border-navy-800 last:border-0">
                <div className="w-7 h-7 bg-navy-800 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  {activityIcons[item.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium">{item.action}</p>
                  <p className="text-steel-400 text-xs mt-0.5">{item.detail}</p>
                </div>
                <span className="text-steel-400/60 text-[11px] flex-shrink-0 mt-0.5">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="card">
          <h3 className="font-heading font-semibold text-lg text-white mb-5">Case Distribution</h3>
          <div className="space-y-3">
            {[
              { label: "Theft", count: 68, pct: 75 },
              { label: "Assault", count: 42, pct: 50 },
              { label: "Fraud", count: 35, pct: 38 },
              { label: "Robbery", count: 28, pct: 30 },
              { label: "Cybercrime", count: 19, pct: 20 },
              { label: "Other", count: 56, pct: 60 },
            ].map(({ label, count, pct }) => (
              <div key={label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-steel-300">{label}</span>
                  <span className="text-steel-400 font-mono">{count}</span>
                </div>
                <div className="h-1.5 bg-navy-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-crimson-500 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
