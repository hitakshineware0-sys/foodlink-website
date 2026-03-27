import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  LayoutDashboard, 
  PlusCircle, 
  MapPin, 
  Users, 
  BarChart3, 
  LogIn, 
  Menu, 
  X,
  Heart,
  Utensils
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Pages
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import DonatePage from './pages/DonatePage';
import NearbyPage from './pages/NearbyPage';
import VolunteerPage from './pages/VolunteerPage';
import ImpactPage from './pages/ImpactPage';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Donate', path: '/donate', icon: PlusCircle },
    { name: 'Nearby', path: '/nearby', icon: MapPin },
    { name: 'Volunteer', path: '/volunteer', icon: Users },
    { name: 'Impact', path: '/impact', icon: BarChart3 },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Utensils className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              FoodLink
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.path ? 'text-primary' : 'text-slate-600'
                }`}
              >
                <link.icon className="w-4 h-4" />
                {link.name}
              </Link>
            ))}
            <Link
              to="/auth"
              className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl text-base font-medium ${
                    location.pathname === link.path ? 'bg-primary/10 text-primary' : 'text-slate-600'
                  }`}
                >
                  <link.icon className="w-5 h-5" />
                  {link.name}
                </Link>
              ))}
              <Link
                to="/auth"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-3 rounded-xl text-base font-medium text-white bg-primary"
              >
                <LogIn className="w-5 h-5" />
                Login / Signup
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Utensils className="text-primary w-6 h-6" />
            <span className="text-xl font-bold text-white">FoodLink</span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed">
            Connecting surplus food with those in need. Join our mission to eliminate food waste and hunger in our community.
          </p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/donate" className="hover:text-primary transition-colors">Donate Food</Link></li>
            <li><Link to="/nearby" className="hover:text-primary transition-colors">Find Food</Link></li>
            <li><Link to="/volunteer" className="hover:text-primary transition-colors">Volunteer</Link></li>
            <li><Link to="/impact" className="hover:text-primary transition-colors">Our Impact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>support@foodlink.org</li>
            <li>+1 (555) 123-4567</li>
            <li>123 Green Way, Eco City</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>&copy; 2026 FoodLink Platform. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

import { FoodProvider } from './context/FoodContext';

export default function App() {
  return (
    <FoodProvider>
      <Router>
        <div className="min-h-screen flex flex-col font-sans">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/donate" element={<DonatePage />} />
              <Route path="/nearby" element={<NearbyPage />} />
              <Route path="/volunteer" element={<VolunteerPage />} />
              <Route path="/impact" element={<ImpactPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </FoodProvider>
  );
}
