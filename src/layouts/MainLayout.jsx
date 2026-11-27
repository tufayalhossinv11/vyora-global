import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import {
  NAV_LINKS,
  FOOTER_COMPANY_LINKS,
  FOOTER_PRODUCT_LINKS,
  COMPANY_CONTACT,
} from '../constants/navigation';

export default function MainLayout({ children }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const isLightHeader = scrolled || mobileMenuOpen || location.pathname.startsWith('/products/');

  return (
    <div className="min-h-screen flex flex-col bg-white text-vyora-black">
      {/* Global Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isLightHeader
            ? 'bg-white/95 backdrop-blur-md text-vyora-black shadow-header border-b border-vyora-border/70'
            : 'bg-gradient-to-b from-black/70 via-black/35 to-transparent text-white'
        }`}
      >
        <div className="container-vyora h-20 flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <Link to="/" className="flex flex-col leading-none group">
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-[0.18em] uppercase">
              VYORA
            </span>
            <span
              className={`text-[9px] sm:text-[10px] font-semibold tracking-[0.28em] uppercase mt-0.5 transition-colors ${
                isLightHeader ? 'text-vyora-gold' : 'text-vyora-gold'
              }`}
            >
              GLOBAL LTD.
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `text-xs font-semibold uppercase tracking-[0.16em] transition-colors relative py-1 ${
                    isActive
                      ? 'text-vyora-gold'
                      : isLightHeader
                        ? 'text-vyora-black/80 hover:text-vyora-gold'
                        : 'text-white/90 hover:text-vyora-gold'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact?type=buyer" className="btn-primary !py-2.5 !px-5">
              Get a Quote
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to="/contact?type=buyer"
              className="rounded-btn bg-vyora-gold px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-vyora-black"
            >
              Quote
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`p-2 rounded-btn border transition-colors ${
                isLightHeader
                  ? 'border-vyora-black/15 text-vyora-black hover:bg-vyora-ivory'
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white text-vyora-black border-t border-vyora-border shadow-editorial">
            <nav className="container-vyora py-6 flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `py-3 text-sm font-semibold uppercase tracking-[0.16em] border-b border-vyora-border/60 ${
                      isActive ? 'text-vyora-gold' : 'text-vyora-black'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/sustainability"
                className={({ isActive }) =>
                  `py-3 text-sm font-semibold uppercase tracking-[0.16em] border-b border-vyora-border/60 ${
                    isActive ? 'text-vyora-gold' : 'text-vyora-black'
                  }`
                }
              >
                Sustainability
              </NavLink>

              <div className="pt-5 flex flex-col gap-3">
                <Link to="/contact?type=buyer" className="btn-primary w-full">
                  Get a Quote
                </Link>
                <a
                  href={COMPANY_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-dark w-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Sourcing Desk
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Global Editorial Footer */}
      <footer className="bg-vyora-black text-white border-t border-white/10 pb-20 lg:pb-0">
        <div className="container-vyora py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" className="inline-flex flex-col leading-none">
                <span className="font-display text-2xl font-extrabold tracking-[0.18em] uppercase text-white">
                  VYORA
                </span>
                <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-vyora-gold mt-1">
                  GLOBAL LTD.
                </span>
              </Link>
              <p className="text-sm text-white/80 font-medium leading-relaxed max-w-xs">
                From Head to Toe.
                <br />
                From Bangladesh to the World.
              </p>
              <p className="text-xs text-white/55 leading-relaxed max-w-sm">
                Global fashion sourcing, product development, quality assurance, and export partner
                connecting international apparel buyers with vetted manufacturing partners across Bangladesh.
              </p>
              <div className="pt-1">
                <Link
                  to="/contact?type=buyer"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-vyora-gold hover:text-white transition-colors"
                >
                  Start a Buyer Enquiry
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Company Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-vyora-gold mb-5">
                Company
              </h3>
              <ul className="space-y-3">
                {FOOTER_COMPANY_LINKS.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-sm text-white/75 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Product Links */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-vyora-gold mb-5">
                Products
              </h3>
              <ul className="grid grid-cols-2 gap-y-3 gap-x-4">
                {FOOTER_PRODUCT_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      className="text-sm text-white/75 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-vyora-gold mb-5">
                Connect
              </h3>
              <ul className="space-y-3.5 text-sm text-white/75">
                <li>
                  <a
                    href={`mailto:${COMPANY_CONTACT.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-vyora-gold shrink-0" />
                    {COMPANY_CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-vyora-gold shrink-0" />
                    {COMPANY_CONTACT.whatsappDisplay} (WhatsApp)
                  </a>
                </li>
                <li className="inline-flex items-start gap-2.5 text-white/65">
                  <MapPin className="w-4 h-4 text-vyora-gold shrink-0 mt-0.5" />
                  <span>{COMPANY_CONTACT.officeAddress}</span>
                </li>
              </ul>

              <div className="mt-6 flex items-center gap-4">
                {COMPANY_CONTACT.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs uppercase tracking-[0.14em] text-white/60 hover:text-vyora-gold transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>© 2026 Vyora Global Ltd. All Rights Reserved.</p>
            <p className="tracking-[0.14em] uppercase">Apparel • Sourcing • Quality • Export</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Conversion Bar (GET A QUOTE + WHATSAPP) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-vyora-black/95 backdrop-blur-md border-t border-white/15 px-4 py-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          <Link to="/contact?type=buyer" className="btn-primary !py-2.5 !px-3 !text-[11px] w-full">
            Get a Quote
          </Link>
          <a
            href={COMPANY_CONTACT.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-btn border border-white/25 bg-vyora-green px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

