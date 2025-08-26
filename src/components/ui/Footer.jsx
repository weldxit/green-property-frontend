import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">The Green Property</h2>
          <p className="mt-4 text-sm text-gray-400">
            Futuristic real estate platform helping you discover properties with ease.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-indigo-400">Home</Link></li>
            <li><Link href="/properties" className="hover:text-indigo-400">Properties</Link></li>
            <li><Link href="/about" className="hover:text-indigo-400">About</Link></li>
            <li><Link href="/blog" className="hover:text-indigo-400">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-indigo-400">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><MapPin size={16}/> Bhubaneswar, Smart City</li>
            <li className="flex items-center gap-2"><Phone size={16}/> +91 98765 43210</li>
            <li className="flex items-center gap-2"><Mail size={16}/> info@thegreenproperty.in</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <Link href="#"><Facebook className="hover:text-indigo-400" /></Link>
            <Link href="#"><Twitter className="hover:text-indigo-400" /></Link>
            <Link href="#"><Instagram className="hover:text-indigo-400" /></Link>
            <Link href="#"><Linkedin className="hover:text-indigo-400" /></Link>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} TheGreenProperty. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
