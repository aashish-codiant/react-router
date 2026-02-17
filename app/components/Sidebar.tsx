import { Link } from "react-router"

export default function Sidebar({ sidebarOpen, setSidebarOpen }: { sidebarOpen: boolean, setSidebarOpen: (open: boolean) => void }) {
    return (
        <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-slate-800 border-r border-slate-700 z-40 transition-all duration-300 overflow-y-auto`}>
            {/* Logo Section */}
            <div className="p-6 border-b border-slate-700">
                <button 
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="flex items-center gap-3 w-full text-slate-50 hover:text-teal-400 transition"
                    title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
                >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">⚙</span>
                    </div>
                    {sidebarOpen && <span className="font-semibold">Dashboard</span>}
                </button>
            </div>

            {/* Navigation */}
            <nav className="px-3 py-6 space-y-2">
                <NavItem 
                    icon="📊" 
                    label="Overview" 
                    to="/admin" 
                    active 
                    sidebarOpen={sidebarOpen} 
                />
                <NavItem 
                    icon="📈" 
                    label="Analytics" 
                    to="/admin/analytics" 
                    sidebarOpen={sidebarOpen} 
                />
                <NavItem 
                    icon="👥" 
                    label="Customers" 
                    to="/admin/customers" 
                    sidebarOpen={sidebarOpen} 
                />
                <NavItem 
                    icon="📦" 
                    label="Products" 
                    to="/admin/products" 
                    sidebarOpen={sidebarOpen} 
                />
                <NavItem 
                    icon="🛒" 
                    label="Orders" 
                    to="/admin/orders" 
                    sidebarOpen={sidebarOpen} 
                />
                <NavItem 
                    icon="⚙️" 
                    label="Settings" 
                    to="/admin/settings" 
                    sidebarOpen={sidebarOpen} 
                />
                <NavItem 
                    icon="❓" 
                    label="Help" 
                    to="/admin/help" 
                    sidebarOpen={sidebarOpen} 
                />
            </nav>

            {/* Footer Info */}
            {sidebarOpen && (
                <div className="absolute bottom-6 left-0 right-0 px-6">
                    <div className="bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border border-teal-500/20 rounded-lg p-3 text-sm">
                        <p className="text-slate-300 font-medium mb-2">Need help?</p>
                        <button className="w-full px-3 py-2 bg-teal-500 text-white rounded text-xs font-semibold hover:bg-teal-600 transition">
                            Contact Support
                        </button>
                    </div>
                </div>
            )}
        </aside>
    )
}

function NavItem({ 
    icon, 
    label, 
    to,
    active = false, 
    sidebarOpen 
}: { 
    icon: string
    label: string
    to: string
    active?: boolean
    sidebarOpen: boolean
}) {
    return (
        <Link 
            to={to}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                active 
                    ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-slate-700/50 hover:text-teal-400'
            }`}
            title={label}
        >
            <span className="text-lg flex-shrink-0">{icon}</span>
            {sidebarOpen && <span className="font-medium">{label}</span>}
        </Link>
    );
}