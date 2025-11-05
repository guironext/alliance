"use client";

import { motion } from "framer-motion";
import { Menu, X, Phone, Mail } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Accueil", href: "#accueil" },
    { name: "Le Projet", href: "#projet" },
    { name: "Véhicules", href: "#vehicules" },
    { name: "Devenir Membre", href: "#membres" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <nav className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-3"
          >
            <div className="relative w-12 h-12 shrink-0">
              <Image
                src="/logo.png"
                alt="ALLIANCES TRANSPORTS Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-red-600 tracking-tight">
                ALLIANCES
              </span>
              <span className="text-sm font-medium text-blue-600 tracking-wide uppercase">
                Transports GIE
              </span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden lg:flex items-center space-x-1"
          >
            {menuItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="px-4 py-2 text-lg font-medium text-gray-700 hover:text-blue-600 hover:bg-red-100 rounded-lg transition-all duration-200"
              >
                {item.name}
              </motion.a>
            ))}
          </motion.div>

          {/* Contact Info - Desktop */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="hidden xl:flex items-center space-x-4"
          >
            <div className="flex items-center space-x-2 text-lg text-gray-600">
              <Phone className="w-4 h-4 text-blue-600" />
              <span className="font-medium">+225 07 08 09 04 05</span>
            </div>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-linear-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-lg font-medium shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-200"
            >
              Nous Rejoindre
            </motion.a>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: isMenuOpen ? "auto" : 0,
            opacity: isMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="lg:hidden overflow-hidden"
        >
          <div className="py-4 space-y-2">
            {menuItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{
                  opacity: isMenuOpen ? 1 : 0,
                  x: isMenuOpen ? 0 : -20,
                }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
              >
                {item.name}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{
                opacity: isMenuOpen ? 1 : 0,
                x: isMenuOpen ? 0 : -20,
              }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="pt-4 border-t border-gray-200 space-y-3"
            >
              <div className="flex items-center space-x-2 px-4 text-sm text-gray-600">
                <Phone className="w-4 h-4 text-blue-600" />
                <span>+243 XX XXX XXXX</span>
              </div>
              <div className="flex items-center space-x-2 px-4 text-sm text-gray-600">
                <Mail className="w-4 h-4 text-blue-600" />
                <span>contact@alliances-transport.com</span>
              </div>
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="block mx-4 text-center bg-linear-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-medium shadow-lg"
              >
                Nous Rejoindre
              </a>
            </motion.div>
          </div>
        </motion.div>
      </nav>
    </header>
  );
}

