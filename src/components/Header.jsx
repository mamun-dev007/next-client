'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import AuthBtn from './authButton/AuthBtn';

const links = [
  { href: '/', label: 'Home' },
  { 
    label: 'About',
    dropdown: [
      { href: '/feedbacks', label: 'Feedbacks' },
      { href: '/private', label: 'private' },
      { href: '/about/contact', label: 'Contact' },
    ]
  },
  { href: '/stories', label: 'Stories' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/tutorials', label: 'Tutorial' },
];

export default function Headers() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-gray-800">
              MyApp
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link, index) => (
              link.dropdown ? (
                <div 
                  key={index}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(index)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className="text-gray-700 hover:text-blue-600 transition flex items-center"
                  >
                    {link.label}
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Dropdown Menu */}
                  {openDropdown === index && (
                    <div className="absolute left-0  w-48 bg-white rounded-md shadow-lg py-1  ">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`   m-3 flex mx-auto  text-gray-700 transition hover:bg-blue-400 px-2 py-1 hover:text-white rounded ${
                            pathname === item.href ? 'text-blue-600 font-semibold' : ''
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-gray-700 hover:text-blue-600 transition ${
                    pathname === link.href ? 'text-blue-600 font-semibold' : ''
                  }`}
                >
                  {link.label}
                </Link>
              )
            ))}
            <AuthBtn></AuthBtn>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {links.map((link, index) => (
              link.dropdown ? (
                <div key={index}>
                  <button
                    onClick={() => setOpenDropdown(openDropdown === index ? null : index)}
                    className="w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-100 rounded-md flex justify-between items-center"
                  >
                    {link.label}
                    <svg 
                      className={`w-4 h-4 transition-transform ${openDropdown === index ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Mobile Dropdown Items */}
                  {openDropdown === index && (
                    <div className="pl-4">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className={`block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-100 rounded-md ${
                            pathname === item.href ? 'text-blue-600 font-semibold bg-gray-100' : ''
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-100 rounded-md ${
                    pathname === link.href ? 'text-blue-600 font-semibold bg-gray-100' : ''
                  }`}
                >
                  {link.label}
                </Link>
              )
            ))}
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-100 rounded-md"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}