"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Close dropdowns when clicking outside or pressing Esc
  useEffect(() => {
    const handleClick = (e) => {
      if (!e.target.closest(".dropdown")) {
        setActiveDropdown(null);
      }
    };

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleDropdownToggle = useCallback((label) => {
    setActiveDropdown((prev) => (prev === label ? null : label));
  }, []);

  const navItems = [
    {
      label: "Properties",
      href: "/properties",
      dropdown: [
        { label: "For Buy", href: "/properties/buy" },
        { label: "For Rent", href: "/properties/rent" },
        { label: "Commercial", href: "/properties/commercial" },
        { label: "Luxury Homes", href: "/properties/luxury" },
      ],
    },
    // {
    //   label: "Pages",
    //   href: "#",
    //   dropdown: [
    //     { label: "About Us", href: "/about" },
    //     { label: "Contact", href: "/contact" },
    //     { label: "Blog", href: "/blog" },
    //     { label: "Careers", href: "/careers" },
    //   ],
    // },
    // { label: "Agents", href: "/agents" },
    // { label: "Events", href: "/events" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center text-2xl font-bold text-green-700">
          <svg
            className="w-8 h-8 mr-2"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" />
            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" />
            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" />
          </svg>
          The Green Property
        </Link>

        
{/* Desktop Menu */}
<div className="hidden md:flex space-x-8">
  {navItems.map((item) => (
    <div
      key={item.label}
      className="relative dropdown"
      onMouseEnter={() => setActiveDropdown(item.label)}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      {item.dropdown ? (
        <button
          aria-haspopup="true"
          aria-expanded={activeDropdown === item.label}
          className="flex items-center gap-1 text-gray-700 hover:text-indigo-600 font-medium transition focus:outline-none"
        >
          {item.label}
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              activeDropdown === item.label ? "rotate-180" : ""
            }`}
          />
        </button>
      ) : (
        <Link
          href={item.href}
          className="text-gray-700 hover:text-indigo-600 font-medium transition"
        >
          {item.label}
        </Link>
      )}

      {/* Dropdown (inside same hover container) */}
      {item.dropdown && (
        <div
          role="menu"
          className={`absolute left-0 mt-2 bg-white shadow-lg rounded-lg w-48 overflow-hidden transition-all duration-300 ${
            activeDropdown === item.label
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <ul className="py-2">
            {item.dropdown.map((drop) => (
              <li key={drop.label}>
                <Link
                  role="menuitem"
                  href={drop.href}
                  className="block px-4 py-2 text-gray-600 hover:text-indigo-600 hover:bg-gray-50 transition"
                  onClick={() => setActiveDropdown(null)}
                >
                  {drop.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  ))}
</div>




        {/* CTA */}
        {/* <div className="hidden md:block">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition">
            Get Started
          </button>
        </div> */}

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-gray-700 p-1 rounded-md hover:bg-gray-100 transition"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-sm">
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-gray-100">
              {item.dropdown ? (
                <div>
                  <button
                    onClick={() => handleDropdownToggle(item.label)}
                    className="flex items-center justify-between w-full px-6 py-3 text-gray-700 hover:text-indigo-600"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        activeDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeDropdown === item.label && (
                    <div className="pl-6 pb-2 bg-gray-50">
                      {item.dropdown.map((drop) => (
                        <Link
                          key={drop.label}
                          href={drop.href}
                          className="block px-4 py-2 text-sm text-gray-600 hover:text-indigo-600"
                          onClick={() => {
                            setMobileOpen(false);
                            setActiveDropdown(null);
                          }}
                        >
                          {drop.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className="block px-6 py-3 text-gray-700 hover:text-indigo-600"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <div className="px-6 py-4 border-t border-gray-100">
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
