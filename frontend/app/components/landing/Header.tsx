import { useState } from "react";
import { Link } from "@remix-run/react";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#curriculum", label: "Curriculum" },
    { href: "#pricing", label: "Pricing" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-200/50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            {/*
              PLACEHOLDER: Logo
              Requirements:
              - Format: SVG or PNG with transparent background
              - Dimensions: Height 32-40px, width auto
              - Variations: Dark version for light backgrounds
              Replace the text below with: <img src="/assets/logo.svg" alt="AlgoQuest" className="h-8 md:h-10" />
            */}
            <span className="text-xl md:text-2xl font-bold text-primary-600">
              AlgoQuest
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-600 hover:text-primary-600 font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/auth/login"
              className="text-gray-600 hover:text-primary-600 font-medium transition-colors"
            >
              Login
            </Link>
            <a href="#pricing" className="btn-primary btn-md">
              Apply Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-600 hover:text-primary-600 font-medium transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/auth/login"
                className="text-gray-600 hover:text-primary-600 font-medium transition-colors"
              >
                Login
              </Link>
              <a href="#pricing" className="btn-primary btn-md text-center">
                Apply Now
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
