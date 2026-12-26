'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Mail,
  Check,
  Phone,
  LayoutGrid,
} from 'lucide-react';
import { BRAND_INFO, LOGO_IMAGE } from '../data/inventory';
import { useStore } from '../context/StoreContext';
import MediaRenderer from './MediaRenderer';

export function SiteHeader({
  searchQuery = '',
  onSearchChange = null,
  onSelectCollection = null,
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { wishlist, bagItems, setBagOpen, setAppointmentOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [logoSpinning, setLogoSpinning] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogoClick = (e) => {
    e.preventDefault();
    setLogoSpinning(true);
    setMobileMenuOpen(false);
    setTimeout(() => setLogoSpinning(false), 680);

    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/');
    }
  };

  const navigateToSection = (sectionId, filterGroup = null) => {
    setMobileMenuOpen(false);
    if (pathname === '/') {
      if (filterGroup && onSelectCollection) {
        onSelectCollection(filterGroup);
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      router.push(`/#${sectionId}`);
    }
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="top-announcement">
          HATTON GARDEN, LONDON EC1N • 15+ YEARS EXPERIENCE • BUY | SELL | TRADE —{' '}
          <a href={BRAND_INFO.phoneHref} style={{ textDecoration: 'underline' }}>
            {BRAND_INFO.phone}
          </a>
        </div>

        {/* Top Utility Row: Left Tools | Centered Logo | Right Tools */}
        <div className="header-inner header-top-row">
          <div className="header-left-tools">
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={21} />
            </button>
            <Link href="/" className="header-action-pill desktop-only-tool" aria-label="Home">
              <Home size={16} />
              <span className="header-btn-label">Home</span>
            </Link>
            {onSearchChange && (
              <button
                type="button"
                className="icon-btn desktop-only-tool"
                aria-label="Search watches & jewellery"
                onClick={() => setSearchOpen((prev) => !prev)}
              >
                <Search size={18} />
              </button>
            )}
          </div>

          <a
            href="/"
            className="logo-link"
            aria-label="LuxeHub London Home"
            onClick={handleLogoClick}
          >
            <img
              src={LOGO_IMAGE}
              alt="LuxeHub London — Luxury Jewellery & Watches"
              className={`logo-img ${logoSpinning ? 'spinning' : ''}`}
            />
          </a>

          <div className="header-right-tools">
            <button
              type="button"
              className="icon-btn desktop-only-tool"
              aria-label="Book Hatton Garden Visit or Valuation"
              onClick={() => setAppointmentOpen(true)}
            >
              <User size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Saved pieces"
              onClick={() => navigateToSection('inventory')}
            >
              <Heart size={18} />
              {wishlist.length > 0 && (
                <span className="badge-count">{wishlist.length}</span>
              )}
            </button>
            <button
              type="button"
              className="header-action-pill mobile-bag-btn"
              aria-label="Bag"
              onClick={() => setBagOpen(true)}
            >
              <ShoppingBag size={16} />
              <span className="mobile-bag-text">BAG ({bagItems.length})</span>
            </button>
          </div>
        </div>

        {/* Second Row: Clean Horizontal Editorial Nav Bar */}
        <nav className="desktop-subnav" aria-label="Primary navigation">
          <button
            type="button"
            className="nav-link nav-link-gold"
            onClick={() => navigateToSection('inventory', 'All')}
          >
            ALL INVENTORY
          </button>
          <button
            type="button"
            className="nav-link nav-link-gold"
            onClick={() => navigateToSection('inventory', 'Luxury Watches')}
          >
            LUXURY WATCHES
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => navigateToSection('inventory', 'Luxury Jewellery')}
          >
            LUXURY JEWELLERY
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => navigateToSection('inventory', 'Gold & Chains')}
          >
            GOLD &amp; CHAINS
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => navigateToSection('services-pillars')}
          >
            BUY • SELL • TRADE
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => navigateToSection('how-it-works')}
          >
            HOW IT WORKS
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => navigateToSection('buy-sell-trade')}
          >
            HATTON GARDEN EC1N
          </button>
        </nav>

        {/* Expandable Search Bar */}
        {searchOpen && onSearchChange && (
          <div className="search-dropdown">
            <div className="search-dropdown-inner">
              <Search size={17} color="#000000" />
              <input
                type="text"
                className="search-input"
                placeholder="Search watches, gold chains, malachite, iced bezels..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="mobile-drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Mobile Navigation"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <a
                href="/"
                onClick={handleLogoClick}
                aria-label="LuxeHub London Home"
              >
                <img
                  src={LOGO_IMAGE}
                  alt="LuxeHub London"
                  className={`logo-img ${logoSpinning ? 'spinning' : ''}`}
                  style={{
                    height: '54px',
                    width: '54px',
                  }}
                />
              </a>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            <div className="mobile-drawer-links">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <button
                type="button"
                onClick={() => navigateToSection('inventory', 'All')}
              >
                All Inventory
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('inventory', 'Luxury Watches')}
              >
                Luxury Watches
              </button>
              <button
                type="button"
                onClick={() =>
                  navigateToSection('inventory', 'Luxury Jewellery')
                }
              >
                Luxury Jewellery
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('inventory', 'Gold & Chains')}
              >
                Gold &amp; Chains
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('services-pillars')}
              >
                Buy • Sell • Trade
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('buy-sell-trade')}
              >
                Hatton Garden EC1N
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAppointmentOpen(true);
                }}
              >
                Book Visit / Valuation
              </button>
              <a href={BRAND_INFO.phoneHref}>Call {BRAND_INFO.phone}</a>
            </div>
          </aside>
        </div>
      )}

      {/* Fixed Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
        <button
          type="button"
          className="mobile-bottom-item active"
          onClick={() => {
            if (pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              router.push('/');
            }
          }}
        >
          <Home size={19} />
          <span>Home</span>
        </button>
        <button
          type="button"
          className="mobile-bottom-item"
          onClick={() => navigateToSection('inventory', 'All')}
        >
          <LayoutGrid size={19} />
          <span>Inventory</span>
        </button>
        <button
          type="button"
          className="mobile-bottom-item"
          onClick={() => {
            if (onSearchChange) {
              setSearchOpen(true);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              navigateToSection('inventory');
            }
          }}
        >
          <Search size={19} />
          <span>Search</span>
        </button>
        <button
          type="button"
          className="mobile-bottom-item"
          onClick={() => setBagOpen(true)}
        >
          <div className="mobile-bottom-icon-wrap">
            <ShoppingBag size={19} />
            <span className="mobile-bottom-badge">{bagItems.length}</span>
          </div>
          <span>Bag</span>
        </button>
        <button
          type="button"
          className="mobile-bottom-item"
          onClick={() => setAppointmentOpen(true)}
        >
          <User size={19} />
          <span>Visit</span>
        </button>
      </nav>
    </>
  );
}

export function SiteFooter() {
  const { setAppointmentOpen } = useStore();
  const [vipEmail, setVipEmail] = useState('');
  const [vipSubmitted, setVipSubmitted] = useState(false);

  const handleVipSubmit = (e) => {
    e.preventDefault();
    if (!vipEmail.trim()) return;
    setVipSubmitted(true);
    setVipEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h4>Showroom</h4>
          <ul>
            <li>{BRAND_INFO.location}</li>
            <li>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                Instagram: {BRAND_INFO.instagramHandle}
              </a>
            </li>
            <li>{BRAND_INFO.stats}</li>
            <li>{BRAND_INFO.disclaimer}</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Collections</h4>
          <ul>
            <li>
              <Link href="/#inventory">All Inventory</Link>
            </li>
            <li>
              <Link href="/#inventory">Luxury Watches</Link>
            </li>
            <li>
              <Link href="/#inventory">Luxury Jewellery</Link>
            </li>
            <li>
              <Link href="/#inventory">Gold &amp; Chains</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>
              <Link href="/#services-pillars">Buy Luxury Pieces</Link>
            </li>
            <li>
              <Link href="/#services-pillars">Sell for Instant Payout</Link>
            </li>
            <li>
              <Link href="/#services-pillars">Trade &amp; Part-Exchange</Link>
            </li>
            <li>
              <button
                type="button"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'inherit',
                  cursor: 'pointer',
                  padding: 0,
                  fontSize: 'inherit',
                }}
                onClick={() => setAppointmentOpen(true)}
              >
                Book EC1N Consultation
              </button>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>{BRAND_INFO.name}</h4>
          <ul>
            <li>{BRAND_INFO.founder}</li>
            <li>{BRAND_INFO.shortLocation}</li>
            <li>{BRAND_INFO.experience}</li>
            <li>
              <a href={BRAND_INFO.phoneHref}>Tel: {BRAND_INFO.phone}</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>VIP Drop List</h4>
          <form className="vip-form" onSubmit={handleVipSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={vipEmail}
              onChange={(e) => setVipEmail(e.target.value)}
              required
            />
            <button type="submit" aria-label="Subscribe">
              <Mail size={18} />
            </button>
          </form>
          {vipSubmitted && (
            <p style={{ color: '#ffffff', marginBottom: '1rem' }}>
              You’re on the LuxeHub London VIP list for new watch &amp;
              jewellery drops.
            </p>
          )}
          <h4>Follow us</h4>
          <div className="social-row">
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
              aria-label="Instagram"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href={BRAND_INFO.phoneHref}
              className="social-pill"
              aria-label="Call LuxeHub London"
            >
              <Phone size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © 2026 {BRAND_INFO.name} • {BRAND_INFO.founder} •{' '}
          {BRAND_INFO.shortLocation}
        </span>
        <span>{BRAND_INFO.disclaimer}</span>
      </div>
    </footer>
  );
}

export function GlobalModals() {
  const {
    bagItems,
    removeFromCart,
    bagOpen,
    setBagOpen,
    appointmentOpen,
    setAppointmentOpen,
    formNotice,
    showNotice,
  } = useStore();

  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    showNotice(
      'Thank you! Suleman Shaikh at LuxeHub London (07352 893835) will respond shortly.',
      4200
    );
    setAppointmentOpen(false);
  };

  const cartTotal = bagItems.reduce((sum, item) => sum + (item.price || 0), 0);

  return (
    <>
      {formNotice && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            bottom: '1.25rem',
            right: '1.25rem',
            zIndex: 250,
            backgroundColor: '#0a0a0a',
            color: '#ffffff',
            padding: '0.85rem 1.25rem',
            borderRadius: '6px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
            fontSize: '0.84rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            border: '1px solid #d4d4d8',
          }}
        >
          <Check size={16} />
          <span>{formNotice}</span>
        </div>
      )}

      {/* Hatton Garden Visit / Buy-Sell-Trade Modal */}
      {appointmentOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setAppointmentOpen(false)}
        >
          <div
            className="modal-card"
            style={{ maxWidth: '540px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setAppointmentOpen(false)}
              aria-label="Close enquiry form"
            >
              <X size={18} />
            </button>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                color: '#000000',
                marginBottom: '0.4rem',
              }}
            >
              Enquire with LuxeHub London
            </h3>
            <p style={{ fontSize: '0.86rem', color: '#52525b' }}>
              Book a private viewing or Buy / Sell / Trade valuation with
              Suleman Shaikh in Hatton Garden, London EC1N, or call{' '}
              <a
                href={BRAND_INFO.phoneHref}
                style={{ color: '#000000', textDecoration: 'underline', fontWeight: 600 }}
              >
                {BRAND_INFO.phone}
              </a>
              .
            </p>
            <form className="form-stack" onSubmit={handleAppointmentSubmit}>
              <input
                type="text"
                className="form-field"
                placeholder="Your Full Name"
                required
              />
              <input
                type="text"
                className="form-field"
                placeholder="Phone Number or Instagram Handle"
                required
              />
              <select className="form-field" defaultValue="Buy">
                <option value="Buy">Buy — View Watch or Jewellery in EC1N</option>
                <option value="Sell">Sell — Instant Valuation &amp; Payout</option>
                <option value="Trade">Trade — Part-Exchange Upgrade</option>
                <option value="Sourcing">Private Watch / Jewellery Sourcing</option>
              </select>
              <textarea
                rows={3}
                className="form-field"
                placeholder="Share the piece, reference, gold weight, or style code..."
              />
              <button type="submit" className="btn-pill-primary">
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Enquiry Bag Modal */}
      {bagOpen && (
        <div className="modal-backdrop" onClick={() => setBagOpen(false)}>
          <div
            className="modal-card"
            style={{ maxWidth: '580px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setBagOpen(false)}
              aria-label="Close enquiry bag"
            >
              <X size={18} />
            </button>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.9rem',
                color: '#000000',
                marginBottom: '0.75rem',
              }}
            >
              Your Enquiry Bag ({bagItems.length})
            </h3>

            {bagItems.length === 0 ? (
              <div style={{ display: 'grid', gap: '1rem' }}>
                <p style={{ fontSize: '0.88rem', color: '#52525b' }}>
                  Your bag is currently empty. Add any watch, chain, or fine
                  jewellery piece from our Hatton Garden inventory to request a
                  private viewing or part-exchange quote.
                </p>
                <button
                  type="button"
                  className="btn-pill-primary"
                  onClick={() => {
                    setBagOpen(false);
                    setAppointmentOpen(true);
                  }}
                >
                  Book Hatton Garden Visit
                </button>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '0.9rem' }}>
                {bagItems.map((item) => {
                  const key = item.cartKey || item.id;
                  return (
                    <div
                      key={key}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.85rem',
                        paddingBottom: '0.85rem',
                        borderBottom: '1px solid rgba(212, 212, 216, 0.2)',
                      }}
                    >
                      <MediaRenderer
                        mediaType={item.mediaType}
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: '58px',
                          height: '58px',
                          objectFit: 'cover',
                          borderRadius: '4px',
                          backgroundColor: '#111111',
                          flexShrink: 0,
                        }}
                      />

                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#52525b' }}>
                          {item.styleCode} • {item.metal} • {item.availability}
                        </div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div
                          style={{
                            fontSize: '0.88rem',
                            fontWeight: 600,
                            color: '#000000',
                          }}
                        >
                          £{(item.price || 0).toLocaleString()}
                        </div>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => removeFromCart(key)}
                          aria-label="Remove item"
                          style={{ marginTop: '0.25rem' }}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '0.25rem',
                    fontSize: '0.98rem',
                    fontWeight: 600,
                  }}
                >
                  <span>Estimated Subtotal</span>
                  <span>£{cartTotal.toLocaleString()}</span>
                </div>

                <button
                  type="button"
                  className="btn-pill-primary"
                  onClick={() => {
                    setBagOpen(false);
                    setAppointmentOpen(true);
                  }}
                >
                  Proceed to Hatton Garden Enquiry
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
