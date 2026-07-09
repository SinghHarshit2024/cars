import React from 'react';
import { Menu, X, Car as CarIcon, BookOpen, Clock, Users, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  bookingCount: number;
}

export default function Header({ currentTab, setCurrentTab, bookingCount }: HeaderProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'fleet', label: 'Our Fleet' },
    { id: 'blog', label: 'Recent Blog' },
    { id: 'bookings', label: 'My Bookings', badge: bookingCount > 0 ? bookingCount : undefined },
    { id: 'about', label: 'About & Stats' }
  ];

  const handleNav = (tabId: string) => {
    setCurrentTab(tabId);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-2 cursor-pointer text-left focus:outline-hidden"
          id="nav-logo"
        >
          <div className="p-2 bg-emerald-50 rounded-lg text-[#01d28e]">
            <CarIcon className="w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-bold tracking-tight">
            <span className="text-gray-900">CAR</span>
            <span className="text-[#01d28e]">BOOK</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`relative py-2 text-sm font-medium tracking-wide transition-colors cursor-pointer focus:outline-hidden ${
                currentTab === item.id ? 'text-[#017bfd]' : 'text-gray-600 hover:text-gray-900'
              }`}
              id={`nav-item-${item.id}`}
            >
              {item.label}
              {item.badge !== undefined && (
                <span className="ml-1.5 px-1.5 py-0.5 text-xs font-semibold bg-red-500 text-white rounded-full">
                  {item.badge}
                </span>
              )}
              {currentTab === item.id && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#017bfd]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Hamburger/Menu trigger matching screenshot exactly */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-900 cursor-pointer focus:outline-hidden py-2 px-3 border border-gray-100 rounded-lg md:hover:bg-gray-50 transition-colors"
          id="menu-trigger-btn"
        >
          <span className="text-xs uppercase font-semibold tracking-widest text-gray-400">Menu</span>
          {isOpen ? <X className="w-5 h-5 text-gray-700" /> : <Menu className="w-5 h-5 text-gray-700" />}
        </button>
      </div>

      {/* Slide-out Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/50"
            />

            {/* Sidebar drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-xs sm:max-w-sm bg-white shadow-2xl p-6 overflow-y-auto flex flex-col"
              id="sidebar-drawer"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-5 mb-6">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-emerald-50 rounded-lg text-[#01d28e]">
                    <CarIcon className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-display font-bold">
                    <span className="text-gray-900">CAR</span>
                    <span className="text-[#01d28e]">BOOK</span>
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-2 flex-grow">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleNav(item.id)}
                    className={`flex items-center justify-between w-full text-left p-3.5 rounded-xl font-medium tracking-wide transition-all cursor-pointer ${
                      currentTab === item.id
                        ? 'bg-blue-50 text-[#017bfd]'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge !== undefined ? (
                      <span className="px-2 py-0.5 text-xs font-bold bg-red-500 text-white rounded-full">
                        {item.badge}
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400 font-normal">→</span>
                    )}
                  </motion.button>
                ))}
              </div>

              <div className="mt-auto border-t border-gray-100 pt-6 text-center">
                <p className="text-xs text-gray-400 font-mono">Premium Vehicle Rentals</p>
                <p className="text-xs text-gray-400 mt-1">© {new Date().getFullYear()} CarBook Inc.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
