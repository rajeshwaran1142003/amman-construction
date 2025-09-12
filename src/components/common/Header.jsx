import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation items with icons
  const navItems = [
    { 
      path: '/', 
      label: 'Home', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    { 
      path: '/about', 
      label: 'About us', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    { 
      path: '/services', 
      label: 'Services & Projects', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    { 
      path: '/contact', 
      label: 'Contact us', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    }
  ];
  return (
    <header className={`w-full sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'backdrop-blur-md bg-white/95 shadow-lg' 
        : 'backdrop-blur-sm bg-white/90'
    }`}>
      {/* Top Header Bar */}
      <div className={`w-full transition-all duration-300 ${
        isScrolled ? 'bg-gradient-to-r from-red-500 to-red-600' : 'bg-[#fb0100]'
      }`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[24px]">
          <div className={`flex flex-col sm:flex-row justify-center items-center transition-all duration-300 ${
            isScrolled ? 'py-2' : 'py-[10px]'
          } gap-2 sm:gap-4 lg:gap-0`}>
            {/* Contact Info Row */}
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 lg:gap-[20px] text-xs animate-fade-in-up">
              {/* Location */}
              <div className="flex items-center gap-[6px] hover:scale-105 transition-transform duration-200">
                <img src="/images/img_location_marker.svg" alt="location" className="w-4 h-4 filter brightness-0 invert" />
                <span className="text-white text-xs font-medium leading-[15px]">
                  1 Soon Lee Street, #02-29 Pioneer Centre, Singapore 627605
                </span>
              </div>
              
              {/* Email */}
              <div className="flex items-center gap-[6px] hover:scale-105 transition-transform duration-200">
                <img src="/images/img_mail.svg" alt="email" className="w-4 h-4 filter brightness-0 invert" />
                <span className="text-white text-xs font-medium leading-[15px]">
                  sales.ammanconstruction@gmail.com
                </span>
              </div>
              
              {/* Phone */}
              <div className="flex items-center gap-[4px] hover:scale-105 transition-transform duration-200">
                <img src="/images/img_phone.svg" alt="phone" className="w-4 h-4 filter brightness-0 invert" />
                <span className="text-white text-xs font-medium leading-[15px]">
                  +65 81195016
                </span>
              </div>
              
              {/* UEN */}
              <div className="hidden lg:block">
                <span className="text-white text-xs font-medium leading-[15px]">
                  UEN NO:202410926D
                </span>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="flex items-center gap-[4px] lg:ml-[44px] animate-fade-in-up">
              <span className="text-white text-xs font-medium leading-[15px]">Follow us on</span>
              <a href="#" className="ml-2 hover:scale-110 transition-transform duration-200">
                <img src="/images/img_facebook.svg" alt="facebook" className="w-4 h-4 filter brightness-0 invert" />
              </a>
              <a href="#" className="hover:scale-110 transition-transform duration-200">
                <img src="/images/img_instagram.svg" alt="instagram" className="w-4 h-4 filter brightness-0 invert" />
              </a>
              <a href="#" className="hover:scale-110 transition-transform duration-200">
                <img src="/images/img_linkedin_original.svg" alt="linkedin" className="w-4 h-4 filter brightness-0 invert" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="w-full bg-white/95 backdrop-blur-md border-b border-gray-200/50">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[24px]">
          <div className={`flex justify-between items-center transition-all duration-300 ${
            isScrolled ? 'py-4' : 'py-[20px]'
          }`}>
            {/* Logo */}
            <div className="flex items-center gap-[10px] animate-fade-in-left">
              <Link to="/">
                <img src="/images/img_amman_constructions.png" alt="logo" className="w-7 h-7 hover:scale-110 transition-transform duration-200" />
              </Link>
              <span className="text-gray-800 text-base font-bold leading-5 hidden sm:block">
                Amman Construction and Engineering PTE Ltd
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-[20px] animate-fade-in-right">
              <nav className="flex flex-col items-start gap-1">
                <div className="flex items-center gap-[32px]">
                  {navItems.map((item, index) => (
                    <Link 
                      key={item.path}
                      to={item.path} 
                      className={`nav-link text-gray-700 text-sm ${index === 0 ? 'font-semibold' : 'font-medium'} leading-[17px] hover:text-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded transition-all duration-200`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </nav>
              
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-105" aria-label="Search">
                <img src="/images/img_search.svg" alt="search" className="w-6 h-6 opacity-70 hover:opacity-100 transition-opacity" />
              </button>
              
              <Button
                text="Get a Quote"
                className="btn btn-primary px-6 py-3 text-sm font-semibold"
                onClick={() => { window.location.href = '/blog'; }}
              />
            </div>

            {/* Mobile/Tablet Icon Navigation */}
            <div className="flex lg:hidden items-center gap-1">
              {/* Icon Navigation for Mobile/Tablet */}
              <nav className="hidden md:flex items-center gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="group flex items-center justify-center p-3 rounded-xl hover:bg-emerald-50 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                    aria-label={item.label}
                    title={item.label}
                  >
                    <span className="text-gray-600 group-hover:text-emerald-600 transition-colors duration-300">
                      {item.icon}
                    </span>
                  </Link>
                ))}
                <button className="group flex items-center justify-center p-3 rounded-xl hover:bg-gray-50 transition-all duration-300 hover:scale-110" aria-label="Search" title="Search">
                  <svg className="w-5 h-5 text-gray-600 group-hover:text-emerald-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </nav>

              {/* Hamburger Menu for Mobile */}
              <button 
                className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-105"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                <div className="w-6 h-6 flex flex-col justify-center items-center gap-1">
                  <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                  <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
                  <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Navigation (only for small screens) */}
          <div className={`${menuOpen ? 'block animate-fade-in-up' : 'hidden'} md:hidden pb-4 border-t border-gray-200/50`}>
            <nav className="flex flex-col gap-4 pt-4">
              {navItems.map((item, index) => (
                <Link 
                  key={item.path}
                  to={item.path} 
                  className={`flex items-center gap-3 text-gray-700 text-sm ${index === 0 ? 'font-bold' : 'font-medium'} leading-[17px] text-left hover:text-emerald-600 transition-colors py-3 px-3 rounded-lg hover:bg-gray-50`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="text-gray-500">
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              ))}
              
              <div className="flex items-center gap-4 pt-2">
                <button className="flex items-center gap-2 p-3 hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-105" aria-label="Search">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span className="text-sm text-gray-700">Search</span>
                </button>
                <Button
                  text="Get a Quote"
                  className="btn btn-primary px-4 py-2 text-sm font-semibold"
                  onClick={() => { window.location.href = '/blog'; }}
                />
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;