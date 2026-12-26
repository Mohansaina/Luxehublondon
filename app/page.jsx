'use client';
import React, { useState, useMemo } from 'react';
import { Heart, X, Phone } from 'lucide-react';
import {
  HERO_VIDEO,
  BRAND_INFO,
  SERVICE_PILLARS,
  JEWELRY_ITEMS,
  SHOWCASE_HIGHLIGHTS,
} from '../src/data/inventory';
import { useStore } from '../src/context/StoreContext';
import MediaRenderer from '../src/components/MediaRenderer';
import { SiteHeader, SiteFooter } from '../src/components/SiteChrome';

export default function HomePage() {
  const { wishlist, toggleWishlist, addToCart, setAppointmentOpen } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JEWELRY_ITEMS.filter((item) => {
      const matchesCategory =
        categoryFilter === 'All' || item.styleTag === categoryFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.metal.toLowerCase().includes(q) ||
        item.gemstone.toLowerCase().includes(q) ||
        item.styleCode.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [categoryFilter, searchQuery]);

  const openQuickView = (product) => {
    setSelectedProduct(product);
    setActiveGalleryIdx(0);
  };

  const scrollToSection = (id, filter = null) => {
    if (filter) {
      setCategoryFilter(filter);
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderProductCard = (item) => {
    const isSaved = wishlist.includes(item.id);
    return (
      <article key={item.id} className="product-card">
        <div className="product-media" onClick={() => openQuickView(item)}>
          <MediaRenderer
            mediaType={item.mediaType}
            src={item.image}
            alt={item.title}
          />
          <button
            type="button"
            className={`wishlist-float-btn ${isSaved ? 'saved' : ''}`}
            aria-label={`Save ${item.title}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(item.id);
            }}
          >
            <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        <h3 className="product-title" onClick={() => openQuickView(item)}>
          {item.title}
        </h3>
        <p className="product-category">
          {item.styleTag} • {item.metal}
        </p>
        <p className="product-price">{item.priceLabel}</p>
        <button
          type="button"
          className="product-quick-btn"
          onClick={() => openQuickView(item)}
        >
          View &amp; Enquire
        </button>
      </article>
    );
  };

  const activeMedia =
    selectedProduct?.gallery?.[activeGalleryIdx] || {
      type: selectedProduct?.mediaType || 'video',
      src: selectedProduct?.image,
    };

  return (
    <div className="app-shell">
      <SiteHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCollection={(tag) => setCategoryFilter(tag)}
      />

      {/* ==================== HERO VIDEO SECTION ==================== */}
      <section id="top" className="hero-section hero-editorial">
        <video
          className="hero-video"
          src={HERO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hero-overlay" />
        <div className="hero-content hero-editorial-content">
          <p className="hero-italic-eyebrow">
            Hatton Garden, London EC1N • 15+ Years Experience
          </p>
          <h1 className="hero-brand-title">LUXEHUB LONDON</h1>
          <p className="hero-italic-subtitle">
            Buy • Sell • Trade — Luxury Jewellery &amp; Watches
          </p>

          <div className="hero-cta-grid">
            <button
              type="button"
              className="hero-grid-btn primary"
              onClick={() => scrollToSection('inventory', 'Luxury Watches')}
            >
              Explore Luxury Watches
            </button>
            <button
              type="button"
              className="hero-grid-btn"
              onClick={() => scrollToSection('inventory', 'Luxury Jewellery')}
            >
              Luxury Jewellery
            </button>
            <button
              type="button"
              className="hero-grid-btn"
              onClick={() => scrollToSection('inventory', 'Gold & Chains')}
            >
              Gold &amp; Chains
            </button>
            <button
              type="button"
              className="hero-grid-btn"
              onClick={() => scrollToSection('services-pillars')}
            >
              Buy • Sell • Trade
            </button>
            <button
              type="button"
              className="hero-grid-btn"
              onClick={() => setAppointmentOpen(true)}
            >
              Book Hatton Garden Visit
            </button>
            <a href={BRAND_INFO.phoneHref} className="hero-grid-btn">
              Call {BRAND_INFO.phone}
            </a>
          </div>
        </div>
      </section>

      {/* ==================== FEATURED BUY / SELL / TRADE BANNER ==================== */}
      <section className="grillz-banner-section">
        <div className="grillz-banner-inner">
          <div className="grillz-banner-content">
            <p
              className="hero-eyebrow"
              style={{ color: '#d4d4d8', marginBottom: '0.6rem' }}
            >
              Suleman Shaikh • Hatton Garden EC1N
            </p>
            <h2 className="section-serif-heading" style={{ color: '#ffffff' }}>
              15+ Years in Luxury Watches &amp; Fine Jewellery
            </h2>
            <p>
              Based in the heart of Hatton Garden, London EC1N, LuxeHub London
              specialises in buying, selling, and trading authenticated luxury
              watches, solid gold chains, and fine diamond jewellery—backed by
              live Niton XRF precious-metal testing and same-day deals.{' '}
              <em>Not affiliated with any brands sold.</em>
            </p>
            <div className="grillz-banner-actions">
              <button
                type="button"
                className="btn-pill-primary"
                onClick={() => setAppointmentOpen(true)}
              >
                Request Valuation / Visit
              </button>
              <a href={BRAND_INFO.phoneHref} className="btn-pill-outline-light">
                Call {BRAND_INFO.phone}
              </a>
            </div>
          </div>

          <div className="grillz-banner-preview">
            <div className="product-grid grillz-two-col">
              {JEWELRY_ITEMS.filter(
                (i) =>
                  i.id === 'lh-watch-santos-skeleton' ||
                  i.id === 'lh-jewel-alhambra-malachite'
              ).map(renderProductCard)}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CURATED INVENTORY GALLERY ==================== */}
      <section id="inventory" className="collection-section">
        <div className="collection-container">
          <div className="collection-header">
            <div>
              <p className="hero-eyebrow" style={{ color: '#52525b' }}>
                Hatton Garden Vault • Live Stock
              </p>
              <h2 className="section-serif-heading">
                Luxury Watches &amp; Jewellery Inventory
              </h2>
            </div>
            <div className="filter-pills">
              {[
                'All',
                'Luxury Watches',
                'Luxury Jewellery',
                'Gold & Chains',
                'Hatton Garden Deals',
              ].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`filter-pill ${
                    categoryFilter === tag ? 'active' : ''
                  }`}
                  onClick={() => setCategoryFilter(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <p
              style={{
                textAlign: 'center',
                color: '#a1a1aa',
                padding: '2rem 0',
              }}
            >
              No pieces matched your search. Call {BRAND_INFO.phone} for live
              Hatton Garden stock.
            </p>
          ) : (
            <div className="product-grid">
              {filteredItems.map(renderProductCard)}
            </div>
          )}

          <div className="collection-footer-cta">
            <button
              type="button"
              className="btn-pill-primary"
              onClick={() => setAppointmentOpen(true)}
            >
              Enquire or Part-Exchange in EC1N
            </button>
          </div>
        </div>
      </section>

      {/* ==================== BUY • SELL • TRADE SERVICES ==================== */}
      <section id="services-pillars" className="experiences-section">
        <div className="experiences-container">
          <div className="experiences-header">
            <p className="hero-eyebrow" style={{ color: '#52525b' }}>
              Our Core Services
            </p>
            <h2 className="section-serif-heading">
              Buy, Sell &amp; Trade in Hatton Garden
            </h2>
          </div>

          <div className="experiences-grid">
            <div className="experience-card">
              <div className="experience-media">
                <MediaRenderer
                  mediaType="video"
                  src="/luxehub/inventory/item-18.mp4"
                  alt="Buy Luxury Watches & Jewellery"
                />
                <span className="experience-eyebrow">Buy</span>
              </div>
              <div className="experience-body">
                <h3>Buy Luxury Watches &amp; Jewellery</h3>
                <p>
                  Shop curated Swiss watches, 18ct &amp; 22ct solid gold chains,
                  and diamond pieces—inspected and ready in Hatton Garden EC1N.
                </p>
                <button
                  type="button"
                  className="experience-cta"
                  onClick={() => scrollToSection('inventory', 'Luxury Watches')}
                >
                  <span>Browse Live Inventory</span>
                </button>
              </div>
            </div>

            <div className="experience-card">
              <div className="experience-media">
                <MediaRenderer
                  mediaType="video"
                  src="/luxehub/inventory/item-17.mp4"
                  alt="Sell Luxury Watches & Gold for Instant Payout"
                />
                <span className="experience-eyebrow">Sell</span>
              </div>
              <div className="experience-body">
                <h3>Sell for Instant Payout</h3>
                <p>
                  Bring your luxury watch, gold, or silver to our EC1N counter
                  for live XRF metal analysis and immediate same-day payment.
                </p>
                <button
                  type="button"
                  className="experience-cta"
                  onClick={() => setAppointmentOpen(true)}
                >
                  <span>Get a Same-Day Quote</span>
                </button>
              </div>
            </div>

            <div className="experience-card">
              <div className="experience-media">
                <MediaRenderer
                  mediaType="video"
                  src="/luxehub/inventory/item-06.mp4"
                  alt="Trade & Part-Exchange"
                />
                <span className="experience-eyebrow">Trade</span>
              </div>
              <div className="experience-body">
                <h3>Trade &amp; Part-Exchange</h3>
                <p>
                  Upgrade your timepiece or fine jewellery effortlessly by
                  trading in your existing piece toward anything in our vault.
                </p>
                <button
                  type="button"
                  className="experience-cta"
                  onClick={() => setAppointmentOpen(true)}
                >
                  <span>Start a Part-Exchange</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== HOW BUY • SELL • TRADE WORKS ==================== */}
      <section id="how-it-works" className="how-it-works-strip">
        <div className="how-it-works-inner">
          <div className="how-header">
            <p className="hero-eyebrow" style={{ color: '#52525b' }}>
              Seamless Process
            </p>
            <h2 className="section-serif-heading">How LuxeHub London Works</h2>
          </div>
          <div className="how-grid">
            <div className="how-card">
              <div className="how-step-num">01</div>
              <h4>Call, DM or Visit EC1N</h4>
              <p>
                Call {BRAND_INFO.phone}, DM {BRAND_INFO.instagramHandle}, or book
                a private slot at our Hatton Garden, London showroom.
              </p>
            </div>
            <div className="how-card">
              <div className="how-step-num">02</div>
              <h4>Authenticate &amp; XRF Test</h4>
              <p>
                15+ years of specialist experience backed by Niton XRF precious
                metal testing and transparent market valuations.
              </p>
            </div>
            <div className="how-card">
              <div className="how-step-num">03</div>
              <h4>Same-Day Collection or Payout</h4>
              <p>
                Complete your purchase, instant bank transfer payout, or
                part-exchange on the spot with total confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 50/50 SPLIT HATTON GARDEN SHOWROOM ==================== */}
      <section id="buy-sell-trade" className="split-section">
        <div className="split-container">
          <div className="split-left">
            <h2 className="section-serif-heading">
              Hatton Garden • London EC1N
            </h2>
            <p>
              Led by <strong>{BRAND_INFO.founder}</strong> with{' '}
              <strong>15+ years of experience</strong>,{' '}
              <strong>LuxeHub London</strong> is your trusted destination in
              Hatton Garden for buying, selling, and trading luxury watches and
              fine jewellery.
            </p>
            <p>
              Call or WhatsApp <strong>{BRAND_INFO.phone}</strong> or message{' '}
              <strong>{BRAND_INFO.instagramHandle}</strong> to arrange a private
              appointment. <em>{BRAND_INFO.disclaimer}.</em>
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-pill-primary"
                onClick={() => setAppointmentOpen(true)}
              >
                Book EC1N Appointment
              </button>
              <a
                href={BRAND_INFO.phoneHref}
                className="btn-pill-outline-light"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                <Phone size={15} />
                <span>{BRAND_INFO.phone}</span>
              </a>
            </div>
          </div>
          <div className="split-right">
            <MediaRenderer
              mediaType="video"
              src="/luxehub/inventory/item-18.mp4"
              alt="LuxeHub London Hatton Garden Watch Vault"
            />
          </div>
        </div>
      </section>

      {/* ==================== SERVICE PILLARS ==================== */}
      <section id="services" className="heritage-section">
        <div className="heritage-container">
          <div className="heritage-header">
            <h2 className="section-serif-heading">The LuxeHub Standard</h2>
            <p className="heritage-sub">
              {BRAND_INFO.shortLocation} • {BRAND_INFO.experience} •{' '}
              {BRAND_INFO.tagline}
            </p>
          </div>
          <div className="heritage-grid">
            {SERVICE_PILLARS.map((pillar) => (
              <article key={pillar.id} className="heritage-card">
                <div className="heritage-media">
                  <MediaRenderer
                    mediaType={pillar.mediaType}
                    src={pillar.image}
                    alt={`${pillar.badge} — ${pillar.title}`}
                  />
                </div>
                <div className="heritage-body">
                  <div className="heritage-year">{pillar.badge}</div>
                  <h3 className="heritage-title">{pillar.title}</h3>
                  <p className="heritage-caption">{pillar.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CURATED SHOWCASE ==================== */}
      <section className="reels-section">
        <div className="reels-container">
          <div className="reels-header">
            <h2 className="section-serif-heading">Featured From Instagram</h2>
            <p className="reels-sub">
              Follow{' '}
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'underline' }}
              >
                {BRAND_INFO.instagramHandle}
              </a>{' '}
              • {BRAND_INFO.stats}
            </p>
          </div>
          <div className="reels-grid">
            {SHOWCASE_HIGHLIGHTS.map((item) => (
              <div key={item.id} className="reel-card">
                <MediaRenderer
                  mediaType={item.mediaType}
                  src={item.image}
                  alt={item.title}
                />
                <div className="reel-caption">
                  <span>{item.subtitle}</span>
                  <h4>{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />

      {/* ==================== PRODUCT QUICK-VIEW MODAL ==================== */}
      {selectedProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
            >
              <X size={18} />
            </button>

            <div className="quickview-grid">
              <div>
                <MediaRenderer
                  mediaType={activeMedia.type}
                  src={activeMedia.src}
                  alt={selectedProduct.title}
                  controls={activeMedia.type === 'video'}
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    borderRadius: '6px',
                    backgroundColor: '#111111',
                  }}
                />
              </div>

              <div>
                <p
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#a1a1aa',
                    marginBottom: '0.4rem',
                  }}
                >
                  {selectedProduct.category} • {selectedProduct.styleCode} •{' '}
                  {selectedProduct.availability}
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2rem',
                    fontWeight: 500,
                    lineHeight: 1.15,
                    marginBottom: '0.75rem',
                    color: '#000000',
                  }}
                >
                  {selectedProduct.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.92rem',
                    lineHeight: 1.7,
                    marginBottom: '1rem',
                    color: '#3f3f46',
                  }}
                >
                  {selectedProduct.description}
                </p>

                <div
                  style={{
                    borderTop: '1px solid rgba(212, 212, 216, 0.25)',
                    borderBottom: '1px solid rgba(212, 212, 216, 0.25)',
                    padding: '0.85rem 0',
                    marginBottom: '1.25rem',
                    fontSize: '0.84rem',
                    display: 'grid',
                    gap: '0.4rem',
                  }}
                >
                  <div>
                    <strong>Metal / Case:</strong> {selectedProduct.metal}
                  </div>
                  <div>
                    <strong>Details:</strong> {selectedProduct.gemstone}
                  </div>
                  <div>
                    <strong>Guide:</strong> {selectedProduct.priceLabel}
                  </div>
                  <div>
                    <strong>Location:</strong> {BRAND_INFO.shortLocation} (
                    {BRAND_INFO.phone})
                  </div>
                </div>

                <div
                  style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}
                >
                  <button
                    type="button"
                    className="btn-pill-primary"
                    onClick={() => addToCart(selectedProduct)}
                  >
                    Add to Enquiry Bag
                  </button>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="product-quick-btn"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.8rem 1.5rem',
                    }}
                  >
                    <Phone size={14} />
                    <span>Call {BRAND_INFO.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
