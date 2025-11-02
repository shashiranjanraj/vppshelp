import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const toggleDropdown = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <header className="bg-brand-purple sticky top-0 z-50 shadow-md">
      {/* Top bar with logo and phone */}
      <div className="bg-brand-purple px-4 md:px-8 py-3 md:py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="text-white font-bold text-xl md:text-2xl">Vivahit Peedit Sangh (VPS)</div>
        </Link>
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:08088010327" className="text-white text-sm md:text-base font-semibold hover:text-brand-yellow transition">
            📞 Freephone 0808 801 0327
          </a>
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="text-white p-2 hover:bg-purple-700 rounded transition"
          >
            <Search size={20} />
          </button>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="bg-purple-800 px-4 md:px-8 py-3 border-t border-purple-700">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow"
          />
        </div>
      )}

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-1 px-8 py-3 bg-brand-purple border-t border-purple-700">
        <div className="relative group">
          <button className="flex items-center gap-2 px-4 py-2 text-white hover:bg-purple-700 rounded-full transition">
            Getting Support
            <ChevronDown size={16} className="group-hover:rotate-180 transition" />
          </button>
          <div className="absolute left-0 top-full hidden group-hover:block bg-white text-dark-grey rounded shadow-lg py-2 w-48 z-10">
            <Link to="/" className="block px-4 py-2 hover:bg-light-grey transition">
              What to expect
            </Link>
            <Link to="/" className="block px-4 py-2 hover:bg-light-grey transition">
              FAQs
            </Link>
          </div>
        </div>

        <div className="relative group">
          <button className="flex items-center gap-2 px-4 py-2 text-white hover:bg-purple-700 rounded-full transition">
            Male Victims
            <ChevronDown size={16} className="group-hover:rotate-180 transition" />
          </button>
          <div className="absolute left-0 top-full hidden group-hover:block bg-white text-dark-grey rounded shadow-lg py-2 w-48 z-10">
            <Link to="/" className="block px-4 py-2 hover:bg-light-grey transition">
              Signs of Abuse
            </Link>
            <Link to="/" className="block px-4 py-2 hover:bg-light-grey transition">
              What is Domestic Abuse
            </Link>
          </div>
        </div>

        <Link to="/" className="px-4 py-2 text-white hover:bg-purple-700 rounded-full transition">
          Frontline Workers
        </Link>

        <Link to="/" className="px-4 py-2 text-white hover:bg-purple-700 rounded-full transition">
          Friends & Family
        </Link>

        <Link to="/" className="px-4 py-2 text-white hover:bg-purple-700 rounded-full transition">
          Contact Us
        </Link>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-purple-800 border-t border-purple-700 py-4">
          <div className="px-4 space-y-2">
            <button
              onClick={() => toggleDropdown('support')}
              className="w-full flex items-center justify-between px-4 py-2 text-white hover:bg-purple-700 rounded transition text-left"
            >
              Getting Support
              <ChevronDown size={16} className={cn('transition', activeDropdown === 'support' && 'rotate-180')} />
            </button>
            {activeDropdown === 'support' && (
              <div className="pl-4 space-y-2">
                <Link to="/" className="block px-4 py-2 text-white hover:bg-purple-700 rounded transition">
                  What to expect
                </Link>
                <Link to="/" className="block px-4 py-2 text-white hover:bg-purple-700 rounded transition">
                  FAQs
                </Link>
              </div>
            )}

            <button
              onClick={() => toggleDropdown('male-victims')}
              className="w-full flex items-center justify-between px-4 py-2 text-white hover:bg-purple-700 rounded transition text-left"
            >
              Male Victims
              <ChevronDown size={16} className={cn('transition', activeDropdown === 'male-victims' && 'rotate-180')} />
            </button>
            {activeDropdown === 'male-victims' && (
              <div className="pl-4 space-y-2">
                <Link to="/" className="block px-4 py-2 text-white hover:bg-purple-700 rounded transition">
                  Signs of Abuse
                </Link>
                <Link to="/" className="block px-4 py-2 text-white hover:bg-purple-700 rounded transition">
                  What is Domestic Abuse
                </Link>
              </div>
            )}

            <Link to="/" className="block px-4 py-2 text-white hover:bg-purple-700 rounded transition">
              Frontline Workers
            </Link>

            <Link to="/" className="block px-4 py-2 text-white hover:bg-purple-700 rounded transition">
              Friends & Family
            </Link>

            <Link to="/" className="block px-4 py-2 text-white hover:bg-purple-700 rounded transition">
              Contact Us
            </Link>

            <a href="tel:08088010327" className="block px-4 py-2 text-brand-yellow font-semibold hover:bg-purple-700 rounded transition">
              📞 Call: 0808 801 0327
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
