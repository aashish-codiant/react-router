export default function Footer () {
    return (
        <footer className="bg-gradient-to-b from-slate-800 to-slate-900 text-slate-300 py-12 mt-16 border-t border-slate-700">
            <div className="max-w-6xl mx-auto px-6 sm:px-8">
                {/* Main Footer Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
                    {/* About Section */}
                    <div>
                        <h3 className="text-slate-50 font-bold text-lg mb-4">About</h3>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Building powerful Shopify apps to help merchants grow their business with modern tools and seamless integrations.
                        </p>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h3 className="text-slate-50 font-bold text-lg mb-4">Product</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="text-slate-400 hover:text-teal-400 transition">Features</a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-teal-400 transition">Pricing</a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-teal-400 transition">Documentation</a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-teal-400 transition">API Docs</a>
                            </li>
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h3 className="text-slate-50 font-bold text-lg mb-4">Support</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="text-slate-400 hover:text-cyan-400 transition">Help Center</a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-cyan-400 transition">Contact Us</a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-cyan-400 transition">Status Page</a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-cyan-400 transition">Community</a>
                            </li>
                        </ul>
                    </div>

                    {/* Legal & Social */}
                    <div>
                        <h3 className="text-slate-50 font-bold text-lg mb-4">Company</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Privacy Policy</a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Terms of Service</a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Blog</a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Careers</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-700 my-8"></div>

                {/* Bottom Section */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    {/* Copyright */}
                    <p className="text-sm text-slate-400">
                        &copy; {new Date().getFullYear()} Your Company. All rights reserved.
                    </p>

                    {/* Social Links */}
                    <div className="flex gap-4">
                        <a 
                            href="#" 
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-700 hover:bg-teal-500 text-slate-300 hover:text-white transition"
                            aria-label="Twitter"
                        >
                            𝕏
                        </a>
                        <a 
                            href="#" 
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-700 hover:bg-cyan-500 text-slate-300 hover:text-white transition"
                            aria-label="GitHub"
                        >
                            ⚙
                        </a>
                        <a 
                            href="#" 
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-700 hover:bg-emerald-500 text-slate-300 hover:text-white transition"
                            aria-label="LinkedIn"
                        >
                            🔗
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    ); 
}