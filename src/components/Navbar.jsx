import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Wallet, ArrowLeft } from "lucide-react";

const Navbar = ({ showBack = false, onBack }) => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-warm-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            {showBack && onBack && (
              <button
                onClick={onBack}
                className="mr-4 p-2 hover:bg-slate-warm-100 rounded-lg transition-colors text-slate-warm-600 hover:text-slate-warm-900"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}

            <Link to="/" className="flex items-center space-x-3 group">
              <div className="bg-gradient-to-br from-coral-400 to-coral-600 p-2 rounded-xl group-hover:scale-105 transition-transform shadow-sm">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold font-display">
                <span className="gradient-text">Split</span>
                <span className="text-slate-warm-900">Ease</span>
              </span>
            </Link>
          </div>

          {!isHome && (
            <Link
              to="/"
              className="text-sm font-medium text-slate-warm-600 hover:text-coral-600 transition-colors"
            >
              Home
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
