"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {
      label: "Properties",
      href: "/properties",
      dropdown: [
        { label: "For Buy", href: "/properties/buy" },
        { label: "For Rent", href: "/properties/rent" },
        { label: "Commercial", href: "/properties/commercial" },
        // { label: "Luxury Homes", href: "/properties/luxury" },
      ],
    },
    {
      label: "Pages",
      href: "#",
      dropdown: [
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
        // { label: "Blog", href: "/blog" },
        // { label: "Careers", href: "/careers" },
      ],
    },
    // {
    //   label: "Agents",
    //   href: "/agents",
    // },
    // {
    //   label: "Events",
    //   href: "/events",
    // },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-indigo-600">
          The Green Property
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <div key={item.label} className="relative group">
              <Link
                href={item.href}
                className="flex items-center gap-1 text-gray-700 hover:text-indigo-600 font-medium transition"
              >
                {item.label}
                {item.dropdown && <ChevronDown className="w-4 h-4 mt-0.5" />}
              </Link>

              {/* Dropdown */}
              {item.dropdown && (
                <div className="absolute left-0 mt-2 hidden group-hover:block bg-white shadow-lg rounded-lg w-48">
                  <ul className="py-2">
                    {item.dropdown.map((drop) => (
                      <li key={drop.label}>
                        <Link
                          href={drop.href}
                          className="block px-4 py-2 text-gray-600 hover:text-indigo-600 hover:bg-gray-50 transition"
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

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-gray-700"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-sm">
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-gray-100">
              <Link
                href={item.href}
                className="block px-6 py-3 text-gray-700 hover:text-indigo-600"
              >
                {item.label}
              </Link>
              {item.dropdown && (
                <div className="pl-6 pb-2">
                  {item.dropdown.map((drop) => (
                    <Link
                      key={drop.label}
                      href={drop.href}
                      className="block px-4 py-2 text-sm text-gray-600 hover:text-indigo-600"
                    >
                      {drop.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
