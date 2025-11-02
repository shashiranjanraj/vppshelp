import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-light-grey text-dark-grey">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12 border-b border-dark-grey/20 pb-12">
          {/* Left Column - Navigation */}
          <div className="space-y-6">
            <h3 className="font-bold text-lg text-dark-grey">Vivahit Peedit Sangh (VPS)</h3>
            <nav className="space-y-3">
              <Link to="/" className="block text-dark-grey hover:text-brand-purple transition font-medium">
                About Us
              </Link>
              <Link to="/" className="block text-dark-grey hover:text-brand-purple transition font-medium">
                Policies & Procedures
              </Link>
              <Link to="/" className="block text-dark-grey hover:text-brand-purple transition font-medium">
                Accessibility
              </Link>
              <Link to="/" className="block text-dark-grey hover:text-brand-purple transition font-medium">
                Site Map
              </Link>
              <a href="#" className="block text-brand-yellow hover:text-brand-purple transition font-bold">
                ❤️ Donate
              </a>
            </nav>
          </div>

          {/* Right Column - Survey CTA */}
          <div className="bg-white p-8 rounded-lg shadow">
            <h4 className="font-bold text-lg mb-3 text-dark-grey">Help Us Improve</h4>
            <p className="text-dark-grey mb-6 text-sm leading-relaxed">
              Vivahit Peedit Sangh (VPS) evaluation survey - Your feedback helps us understand the impact of our services and improve support for men affected by domestic abuse.
            </p>
            <button className="bg-brand-purple text-white px-6 py-2 rounded-full font-bold hover:bg-purple-800 transition w-full">
              Take Survey
            </button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo and Info */}
          <div className="text-center md:text-left">
            <p className="text-dark-grey text-sm mb-3">
              Vivahit Peedit Sangh (VPS) is commissioned by <strong>Respect</strong>
            </p>
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs text-dark-grey/60">
              <span>© 2024 Vivahit Peedit Sangh (VPS)</span>
            </div>
          </div>

          {/* Social Media Icons */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-dark-grey hover:text-brand-purple transition p-2 hover:bg-white rounded-full">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-dark-grey hover:text-brand-purple transition p-2 hover:bg-white rounded-full">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-dark-grey hover:text-brand-purple transition p-2 hover:bg-white rounded-full">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-dark-grey hover:text-brand-purple transition p-2 hover:bg-white rounded-full">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
