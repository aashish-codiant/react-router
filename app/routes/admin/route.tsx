import "../../app.css"
import { Layout } from "app/components";

export default function Admin() {
  return (
    <Layout>
      {/* Dashboard Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-50 mb-2">Dashboard</h1>
        <p className="text-slate-400">Welcome back! Here's your business overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          label="Total Revenue" 
          value="$24,582" 
          change="+12.5%" 
          icon="💰"
          color="teal"
        />
        <StatCard 
          label="Total Orders" 
          value="1,234" 
          change="+8.2%" 
          icon="🛒"
          color="cyan"
        />
        <StatCard 
          label="Active Customers" 
          value="856" 
          change="+5.3%" 
          icon="👥"
          color="emerald"
        />
        <StatCard 
          label="Conversion Rate" 
          value="3.24%" 
          change="+2.1%" 
          icon="📈"
          color="teal"
        />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Top Products */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-emerald-500/50 transition">
          <h2 className="text-lg font-semibold text-slate-50 mb-4">Top Products</h2>
          <ul className="space-y-3">
            <ProductItem name="Premium Subscription" sales="234 sales" revenue="$7,020" />
            <ProductItem name="Basic Package" sales="156 sales" revenue="$4,680" />
            <ProductItem name="Advanced Bundle" sales="89 sales" revenue="$8,900" />
          </ul>
        </div>

        {/* Performance Metrics */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-teal-500/50 transition">
          <h2 className="text-lg font-semibold text-slate-50 mb-4">Performance</h2>
          <div className="space-y-4">
            <ProgressBar label="Page Load Speed" value={92} color="teal" />
            <ProgressBar label="Customer Satisfaction" value={88} color="cyan" />
            <ProgressBar label="Uptime" value={99.9} color="emerald" />
          </div>
        </div>
      </div>
    </Layout>
  );
}

function StatCard({ label, value, change, icon, color }: { label: string; value: string; change: string; icon: string; color: 'teal' | 'cyan' | 'emerald' }) {
  const colorClass = {
    teal: 'from-teal-500/10 to-cyan-500/5 border-teal-500/30 hover:border-teal-500/50',
    cyan: 'from-cyan-500/10 to-teal-500/5 border-cyan-500/30 hover:border-cyan-500/50',
    emerald: 'from-emerald-500/10 to-teal-500/5 border-emerald-500/30 hover:border-emerald-500/50',
  }[color];

  return (
    <div className={`bg-gradient-to-br ${colorClass} border rounded-xl p-6 transition`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-sm font-medium mb-1">{label}</p>
          <h3 className="text-3xl font-bold text-slate-50">{value}</h3>
          <p className="text-emerald-400 text-sm mt-2">{change} from last month</p>
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
    </div>
  );
}

function ActivityItem({ icon, title, subtitle, time }: any) {
  return (
    <div className="flex gap-3 pb-3 border-b border-slate-700 last:border-0 last:pb-0">
      <span className="text-2xl flex-shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-slate-50 font-medium text-sm">{title}</p>
        <p className="text-slate-400 text-xs">{subtitle}</p>
        <p className="text-slate-500 text-xs mt-1">{time}</p>
      </div>
    </div>
  );
}

function ProductItem({ name, sales, revenue }: any) {
  return (
    <div className="flex items-center justify-between pb-3 border-b border-slate-700 last:border-0">
      <div>
        <p className="text-slate-50 font-medium text-sm">{name}</p>
        <p className="text-slate-400 text-xs">{sales}</p>
      </div>
      <span className="text-teal-400 font-semibold text-sm">{revenue}</span>
    </div>
  );
}

function ProgressBar({ label, value, color }: { label: string; value: number; color: 'teal' | 'cyan' | 'emerald' }) {
  const colorClass = {
    teal: 'bg-teal-500',
    cyan: 'bg-cyan-500',
    emerald: 'bg-emerald-500',
  }[color];

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-slate-300 text-sm font-medium">{label}</span>
        <span className="text-slate-50 font-semibold text-sm">{value}%</span>
      </div>
      <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colorClass} rounded-full`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
}
