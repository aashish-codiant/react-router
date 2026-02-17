import "../../app.css";
import { login } from "../../shopify.server";
import type { LoaderFunctionArgs } from "react-router";
import { redirect, Form, useLoaderData } from "react-router";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  return { showForm: Boolean(login) };
};

export default function App() {
  const { showForm } = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section with Graphic */}
      <div className="relative w-full h-8 sm:h-16 md:h-[8rem] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900 opacity-40"></div>
        <div className="relative z-10 w-full h-full flex items-center justify-center px-6">
          <div className="w-96 h-96 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-400 shadow-2xl transform -rotate-12 opacity-90"></div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-6 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto">
          {/* Heading and Tagline */}
          <div className="text-center mb-10">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-50">
              A React Router Shopify app
            </h1>
            <p className="mt-4 text-md sm:text-lg text-slate-300">
              A concise tagline that highlights your app's value and how it
              helps merchants grow their business.
            </p>
          </div>

          {/* Form Section */}
          {showForm && (
            <div className="flex justify-center mb-16">
              <Form method="post" action="/auth/login" className="w-full max-w-md">
                <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-xl p-6 sm:p-8 shadow-lg">
                  <label className="block text-sm text-slate-200 mb-2">
                    <div className="font-semibold mb-3">Shop domain</div>
                  </label>
                  <input
                    name="shop"
                    type="text"
                    placeholder="my-shop-domain.myshopify.com"
                    className="w-full px-4 py-3 border border-slate-700 bg-slate-900 text-slate-100 placeholder-slate-400 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 mb-2"
                  />
                  <div className="text-xs text-slate-400 mb-6">e.g. my-shop-domain.myshopify.com</div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-lg shadow hover:shadow-lg transition"
                  >
                    Log in
                  </button>
                </div>
              </Form>
            </div>
          )}

          {/* Features Grid */}
          <div className="mt-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-50 text-center mb-10">Why choose us</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <li className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-lg p-6 hover:border-teal-500 transition">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-teal-500 text-white font-bold mb-4">✓</span>
                <div>
                  <strong className="block font-semibold text-slate-50 mb-2">Real-time Analytics</strong>
                  <span className="text-sm text-slate-300">Track sales, orders, and customer data with instant insights.</span>
                </div>
              </li>

              <li className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-lg p-6 hover:border-cyan-500 transition">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-cyan-500 text-white font-bold mb-4">✓</span>
                <div>
                  <strong className="block font-semibold text-slate-50 mb-2">Seamless Integration</strong>
                  <span className="text-sm text-slate-300">Works smoothly with Shopify's core features and other apps.</span>
                </div>
              </li>

              <li className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-lg p-6 hover:border-emerald-500 transition">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-emerald-500 text-white font-bold mb-4">✓</span>
                <div>
                  <strong className="block font-semibold text-slate-50 mb-2">24/7 Support</strong>
                  <span className="text-sm text-slate-300">Get help anytime with our dedicated support team.</span>
                </div>
              </li>

              <li className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-lg p-6 hover:border-teal-400 transition">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-teal-400 text-white font-bold mb-4">✓</span>
                <div>
                  <strong className="block font-semibold text-slate-50 mb-2">Automated Workflows</strong>
                  <span className="text-sm text-slate-300">Save time with powerful automation for repetitive tasks.</span>
                </div>
              </li>

              <li className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-lg p-6 hover:border-cyan-400 transition">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-cyan-400 text-white font-bold mb-4">✓</span>
                <div>
                  <strong className="block font-semibold text-slate-50 mb-2">Custom Reports</strong>
                  <span className="text-sm text-slate-300">Generate detailed reports tailored to your business needs.</span>
                </div>
              </li>

              <li className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-lg p-6 hover:border-emerald-400 transition">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-emerald-400 text-white font-bold mb-4">✓</span>
                <div>
                  <strong className="block font-semibold text-slate-50 mb-2">Secure & Reliable</strong>
                  <span className="text-sm text-slate-300">Enterprise-grade security to protect your store and customers.</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
