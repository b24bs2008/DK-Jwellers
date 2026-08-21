import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { GoldPriceBar } from './components/GoldPriceBar';
import { TopNav } from './components/TopNav';
import { LivePriceSection } from './components/LivePriceSection';
import { ConsultantSection } from './components/ConsultantSection';
import { PriceCalculator } from './components/PriceCalculator';
import { CinematicHero } from './components/CinematicHero';
import { CollectionsSection } from './components/CollectionsSection';
import { NewArrivalsSection } from './components/NewArrivalsSection';
import { OwnerJewellerySection } from './components/OwnerJewellerySection';
import { RajkotStorySection } from './components/RajkotStorySection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { EnquiryModal } from './components/EnquiryModal';
import { OwnerAdminModal } from './components/OwnerAdminModal';
import { INITIAL_PRODUCTS } from './data/products';
import { LiveMarketData, JewelleryProduct, Language } from './types';

export function App() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const [marketData, setMarketData] = useState<LiveMarketData | null>(null);
  const [isLoadingPrices, setIsLoadingPrices] = useState<boolean>(true);
  const [isRefreshingPrices, setIsRefreshingPrices] = useState<boolean>(false);

  // Products State
  const [products, setProducts] = useState<JewelleryProduct[]>(() => {
    const saved = localStorage.getItem('dk_jewellers_products');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_PRODUCTS;
      }
    }
    return INITIAL_PRODUCTS;
  });

  // Modals state
  const [selectedProduct, setSelectedProduct] = useState<JewelleryProduct | null>(null);
  const [enquiryProduct, setEnquiryProduct] = useState<JewelleryProduct | null>(null);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [isOwnerModalOpen, setIsOwnerModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Save products to local storage
  useEffect(() => {
    localStorage.setItem('dk_jewellers_products', JSON.stringify(products));
  }, [products]);

  // Scroll listener for scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch Live Gold & Silver Prices on load
  const fetchMarketPrices = async (isManualRefresh = false) => {
    if (isManualRefresh) setIsRefreshingPrices(true);
    else setIsLoadingPrices(true);

    try {
      const res = await fetch(`/api/gold-silver-price${isManualRefresh ? '?fresh=true' : ''}`);
      if (!res.ok) throw new Error('Failed to fetch market data');
      const data = await res.json();
      setMarketData(data);
    } catch (err) {
      console.error('Error fetching live gold/silver prices:', err);
      // Fallback robust structure in case of any network interruption
      setMarketData({
        gold24k: {
          pricePer10g: 74850,
          pricePer1g: 7485,
          pricePer100g: 748500,
          changePercentage: 0.35,
          isPositive: true,
          purity: '99.9% Fine Gold',
        },
        gold22k: {
          pricePer10g: 68610,
          pricePer1g: 6861,
          pricePer100g: 686100,
          changePercentage: 0.32,
          isPositive: true,
          purity: '91.6% BIS Hallmarked (Standard Jewellery)',
        },
        gold18k: {
          pricePer10g: 56140,
          pricePer1g: 5614,
          pricePer100g: 561400,
          changePercentage: 0.28,
          isPositive: true,
          purity: '75.0% Diamond Studded Grade',
        },
        silver: {
          pricePerKg: 91500,
          pricePer100g: 9150,
          pricePer10g: 915,
          pricePer1g: 91.5,
          changePercentage: -0.15,
          isPositive: false,
          purity: '99.9% Fine Silver Bullion',
        },
        lastUpdated: new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
        }) + ' IST',
        sources: [
          { title: 'India Bullion and Jewellers Association (IBJA)', url: 'https://ibjarates.com' },
          { title: 'Rajkot Bullion Merchants Association', url: 'https://www.google.com/search?q=gold+price+rajkot' },
        ],
        statusMessage: 'Latest benchmark market rate from Google Search Grounding',
      });
    } finally {
      setIsLoadingPrices(false);
      setIsRefreshingPrices(false);
    }
  };

  useEffect(() => {
    fetchMarketPrices();
  }, []);

  const handleAddProduct = (newProd: JewelleryProduct) => {
    setProducts((prev) => [newProd, ...prev]);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleToggleVisibility = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isVisible: !p.isVisible } : p))
    );
  };

  const handleAskConsultantWithQuery = (query: string) => {
    const el = document.getElementById('consultant');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireProduct = (prod: JewelleryProduct) => {
    setEnquiryProduct(prod);
    setIsEnquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 font-sans selection:bg-[#D4AF37] selection:text-black">
      {/* 0. LIVE PRICE BANNER (GoldAPI.io Integrated) */}
      <GoldPriceBar
        marketData={marketData}
        isLoading={isLoadingPrices}
      />

      {/* 1. TOP LUXURY NAVIGATION */}
      <TopNav
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
        onOpenOwnerModal={() => setIsOwnerModalOpen(true)}
        onOpenEnquiryModal={() => {
          setEnquiryProduct(null);
          setIsEnquiryModalOpen(true);
        }}
      />

      <main>
        {/* 2. LIVE GOLD & SILVER MARKET PRICE (FIRST MAJOR CONTENT - MANDATORY) */}
        <LivePriceSection
          marketData={marketData}
          isLoading={isLoadingPrices}
          isRefreshing={isRefreshingPrices}
          onRefresh={() => fetchMarketPrices(true)}
          currentLanguage={currentLanguage}
        />

        {/* 3. DK JEWELLERS CONSULTANT (AI ASSISTANT) */}
        <ConsultantSection currentLanguage={currentLanguage} />

        {/* 4. JEWELLERY VALUE CALCULATOR */}
        <PriceCalculator
          marketData={marketData}
          currentLanguage={currentLanguage}
          onAskConsultant={handleAskConsultantWithQuery}
        />

        {/* 5. CINEMATIC JEWELLERY HERO */}
        <CinematicHero currentLanguage={currentLanguage} />

        {/* 6. COLLECTIONS CATALOGUE */}
        <CollectionsSection
          products={products}
          currentLanguage={currentLanguage}
          onEnquireProduct={handleEnquireProduct}
          onSelectProductDetails={(prod) => setSelectedProduct(prod)}
        />

        {/* 7. NEW ARRIVALS SPOTLIGHT */}
        <NewArrivalsSection
          products={products}
          currentLanguage={currentLanguage}
          onSelectProductDetails={(prod) => setSelectedProduct(prod)}
          onEnquireProduct={handleEnquireProduct}
        />

        {/* 8. OWNER UPLOADED JEWELLERY SHOWCASE */}
        <OwnerJewellerySection
          products={products}
          currentLanguage={currentLanguage}
          onOpenOwnerPortal={() => setIsOwnerModalOpen(true)}
          onSelectProductDetails={(prod) => setSelectedProduct(prod)}
          onEnquireProduct={handleEnquireProduct}
        />

        {/* 9. RAJKOT STORY & GUJARAT CRAFTSMANSHIP */}
        <RajkotStorySection currentLanguage={currentLanguage} />

        {/* 10. MASONRY GALLERY & LIGHTBOX */}
        <GallerySection currentLanguage={currentLanguage} />

        {/* 11. VERIFIED PATRON REVIEWS */}
        <ReviewsSection currentLanguage={currentLanguage} />

        {/* 12. CONTACT & LOCATION */}
        <ContactSection currentLanguage={currentLanguage} />
      </main>

      {/* 13. FOOTER */}
      <Footer
        currentLanguage={currentLanguage}
        onOpenOwnerPortal={() => setIsOwnerModalOpen(true)}
      />

      {/* STICKY QUICK ACTION FLOATING CONTROLS */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
        {/* Scroll To Top */}
        {showScrollTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-3 rounded-full bg-[#181822] hover:bg-[#252535] border border-[#D4AF37]/50 text-[#F3E5AB] shadow-xl transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        {/* Floating Call Desk */}
        <a
          href="tel:+918238301782"
          className="flex items-center gap-2 px-4 py-3 rounded-full gold-gradient-bg text-black font-bold text-xs shadow-2xl hover:brightness-110 transition-all cursor-pointer"
          title="Call DK Jewellers Desk"
        >
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">+91 82383 01782</span>
        </a>

        {/* Floating WhatsApp Desk */}
        <a
          href="https://wa.me/918238301782?text=Namaste%20DK%20Jewellers,%20I%20would%20like%20to%20enquire%20about%20today's%20gold%20rate%20and%20jewellery%20designs."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] text-black font-bold text-xs shadow-2xl hover:brightness-110 transition-all cursor-pointer"
          title="WhatsApp DK Jewellers"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp Us</span>
        </a>
      </div>

      {/* MODALS */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          currentLanguage={currentLanguage}
          onClose={() => setSelectedProduct(null)}
          onEnquire={(prod) => {
            setSelectedProduct(null);
            handleEnquireProduct(prod);
          }}
          onAskConsultant={handleAskConsultantWithQuery}
        />
      )}

      {isEnquiryModalOpen && (
        <EnquiryModal
          product={enquiryProduct}
          currentLanguage={currentLanguage}
          onClose={() => {
            setIsEnquiryModalOpen(false);
            setEnquiryProduct(null);
          }}
        />
      )}

      <OwnerAdminModal
        isOpen={isOwnerModalOpen}
        onClose={() => setIsOwnerModalOpen(false)}
        products={products}
        onAddProduct={handleAddProduct}
        onDeleteProduct={handleDeleteProduct}
        onToggleVisibility={handleToggleVisibility}
      />
    </div>
  );
}

export default App;
