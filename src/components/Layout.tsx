import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Info, Users, FileText, AlertCircle, Image, Phone, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { getItems } from '../lib/storage';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthReady } = useAuth();
  const { t, i18n } = useTranslation();
  const [homepage, setHomepage] = useState<any>(null);

  useEffect(() => {
    const fetchHomepage = async () => {
      const data = await getItems('homepage');
      if (data && data.length > 0) {
        setHomepage(data[0]);
        document.title = `${data[0].heroTitle || 'Sonaichiwadi'} Grampanchayat`;
      } else {
        document.title = 'Sonaichiwadi Grampanchayat';
      }
    };
    fetchHomepage();
  }, [location.pathname]); // Re-fetch on navigation to ensure updates are seen

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About Village', path: '/about', icon: Info },
    { name: 'Members', path: '/members', icon: Users },
    { name: 'Schemes', path: '/schemes', icon: FileText },
    { name: 'Complaints', path: '/complaint', icon: AlertCircle },
    { name: 'Gallery', path: '/gallery', icon: Image },
    { name: 'Contact', path: '/contact', icon: Phone },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1e1] font-sans">
      {/* Top Bar */}
      <div className="bg-[#f1c40f] text-[#1a472a] text-xs font-bold py-1 px-4 flex flex-wrap justify-between items-center z-20 relative">
        <div className="flex items-center gap-4">
          <select 
            className="bg-transparent border-none outline-none cursor-pointer font-bold"
            onChange={handleLanguageChange}
            value={i18n.language}
          >
            <option value="en">English</option>
            <option value="mr">मराठी</option>
            <option value="hi">हिंदी</option>
          </select>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden sm:block hover:underline">{t('Skip to Main Content')}</button>
          
          {!isAuthReady ? (
            <div className="w-16 h-6 animate-pulse bg-gray-300 rounded ml-2"></div>
          ) : user ? (
            <div className="flex items-center gap-2 ml-2">
              <span className="hidden md:inline text-[#1a472a]">Hi, {user.username}</span>
              {user.role === 'admin' && (
                <Link to="/admin" className="bg-[#1a472a] text-white px-3 py-1 rounded hover:bg-[#2c5e3b] transition-colors flex items-center gap-1">
                  <LayoutDashboard size={14} /> <span className="hidden sm:inline">{t('Dashboard')}</span>
                </Link>
              )}
              <button onClick={handleLogout} className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition-colors flex items-center gap-1">
                <LogOut size={14} /> <span className="hidden sm:inline">{t('Logout')}</span>
              </button>
            </div>
          ) : (
            <Link to="/login" className="bg-[#1a472a] text-white px-3 py-1 rounded hover:bg-[#2c5e3b] transition-colors ml-2">{t('Login')}</Link>
          )}
        </div>
      </div>

      {/* Header */}
      <header className="bg-[#1a472a] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/village/1920/400')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4 py-6 flex flex-col items-center text-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-2 w-full max-w-5xl">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/1200px-Emblem_of_India.svg.png" alt="Emblem" className="h-20 md:h-24 w-auto drop-shadow-lg" referrerPolicy="no-referrer" />
            <div className="flex-1">
              <h1 className="text-3xl md:text-5xl font-extrabold text-[#f1c40f] tracking-wide uppercase drop-shadow-md mb-2">
                {t(homepage?.heroTitle || 'Sonaichiwadi Grampanchayat')}
              </h1>
              <p className="text-lg md:text-2xl mt-1 font-semibold text-white drop-shadow-md">
                {t(`Taluka: ${homepage?.villageTaluka || 'Tuljapur'}, District: ${homepage?.villageDistrict || 'Dharashiv'}`)}
              </p>
            </div>
            <img src="https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/1200px-Flag_of_India.svg.png" alt="Flag" className="h-16 md:h-20 w-auto drop-shadow-lg hidden md:block" referrerPolicy="no-referrer" />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <ul className="flex flex-wrap justify-center md:justify-between items-center py-3 gap-4 md:gap-0">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors duration-200 font-medium ${
                      isActive
                        ? 'bg-[#1a472a] text-white'
                        : 'text-gray-700 hover:bg-[#e8f5e9] hover:text-[#1a472a]'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="hidden md:inline">{t(link.name)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#1a472a] text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 mb-4">
            <p className="flex items-center gap-2">
              <Phone size={18} className="text-[#f1c40f]" />
              Contact: {homepage?.villageContact || '+91 9876543210'}
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#f1c40f]">✉</span>
              Email: {homepage?.villageEmail || 'info@sonaichiwadi.in'}
            </p>
            <div className="flex gap-4 mt-2 md:mt-0">
              {/* Social Icons Placeholder */}
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80">f</div>
              <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80">t</div>
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80">w</div>
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80">y</div>
            </div>
          </div>
          <div className="border-t border-[#2c5e3b] pt-4 text-sm text-gray-300">
            <p>{t(`Copyright © 2024 Gram Panchayat ${homepage?.heroTitle || 'Sonaichiwadi'}. All Rights Reserved.`)}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
