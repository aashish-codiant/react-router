import { Link } from "react-router"
export default function Header() {
    return (
        <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4">
                <div className="flex items-center justify-between gap-8">
                    {/* Logo & Brand */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-lg">⚡</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-slate-50">My Shopify App</h1>
                            <p className="text-xs text-slate-400">Powered by Shopify</p>
                        </div>
                    </div>

                    {/* Navigation Links - Hidden on Mobile */}
                    <nav className="hidden lg:flex items-center gap-8">
                        <Link 
                            to="/admin/features" 
                            className="text-slate-300 hover:text-teal-400 transition font-medium text-sm"
                        >
                            Features
                        </Link>
                        <Link 
                            to="/admin/pricing" 
                            className="text-slate-300 hover:text-cyan-400 transition font-medium text-sm"
                        >
                            Pricing
                        </Link>
                        <Link 
                            to="/admin/docs" 
                            className="text-slate-300 hover:text-emerald-400 transition font-medium text-sm"
                        >
                            Documentation
                        </Link>
                        <Link 
                            to="/admin/support" 
                            className="text-slate-300 hover:text-teal-400 transition font-medium text-sm"
                        >
                            Support
                        </Link>
                    </nav>

                    {/* CTA Button */}
                    <div className="flex items-center gap-3">
                        <button className="hidden sm:inline-flex px-5 py-2 text-sm font-semibold text-slate-300 hover:text-slate-50 transition">
                            Sign In
                        </button>
                        <button className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition text-sm">
                            Get Started
                        </button>
                    </div>
                </div>
            </div>
        </header>
    )
}