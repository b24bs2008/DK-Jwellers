import React, { useState } from 'react';
import { Sparkles, Maximize2, X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/products';
import { Language } from '../types';
import { translations } from '../translations';

interface GallerySectionProps {
  currentLanguage: Language;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ currentLanguage }) => {
  const t = translations[currentLanguage];
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  const filters = [
    { id: 'all', label: t.gallerySection.filterAll },
    { id: 'bridal', label: t.gallerySection.filterBridal },
    { id: 'gold', label: t.gallerySection.filterGold },
    { id: 'diamond', label: t.gallerySection.filterDiamond },
    { id: 'showroom', label: t.gallerySection.filterShowroom },
  ];

  const filteredGallery = GALLERY_ITEMS.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setZoomLevel(1);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setZoomLevel(1);
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
      setZoomLevel(1);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length);
      setZoomLevel(1);
    }
  };

  return (
    <section id="gallery" className="py-14 md:py-20 bg-[#09090b] relative border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F3E5AB] text-xs font-semibold uppercase tracking-wider mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.gallerySection.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif-luxury font-bold text-white tracking-wide">
            {t.gallerySection.title}
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1.5">
            {t.gallerySection.subtitle}
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeFilter === f.id
                  ? 'gold-gradient-bg text-black font-bold shadow-md'
                  : 'bg-[#181822] text-zinc-300 hover:text-white border border-zinc-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="glass-card rounded-2xl overflow-hidden group cursor-pointer relative aspect-[4/3] border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all shadow-lg"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5">
                <span className="text-[10px] uppercase font-mono text-[#D4AF37] font-bold">
                  {item.tags}
                </span>
                <h4 className="text-base font-serif-luxury font-bold text-white mt-0.5">
                  {item.title}
                </h4>
                <div className="inline-flex items-center gap-1 text-xs text-zinc-300 mt-2">
                  <Maximize2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Click to view full screen</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4">
          {/* Top Control Bar */}
          <div className="absolute top-4 right-4 flex items-center gap-3 z-50">
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(z + 0.3, 2.5))}
              className="p-2 rounded-full bg-zinc-800 text-white hover:bg-zinc-700"
              title="Zoom In"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(z - 0.3, 1))}
              className="p-2 rounded-full bg-zinc-800 text-white hover:bg-zinc-700"
              title="Zoom Out"
            >
              <ZoomOut className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={closeLightbox}
              className="p-2 rounded-full bg-zinc-800 text-white hover:bg-red-900/50"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Arrows */}
          <button
            type="button"
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-zinc-900/80 border border-zinc-700 text-white hover:bg-zinc-800 z-50"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-zinc-900/80 border border-zinc-700 text-white hover:bg-zinc-800 z-50"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image Canvas */}
          <div className="max-w-5xl max-h-[80vh] overflow-hidden flex items-center justify-center">
            <img
              src={filteredGallery[lightboxIndex].imageUrl}
              alt={filteredGallery[lightboxIndex].title}
              style={{ transform: `scale(${zoomLevel})` }}
              className="max-w-full max-h-[75vh] object-contain transition-transform duration-200 rounded-lg shadow-2xl"
            />
          </div>

          {/* Caption */}
          <div className="text-center mt-4 z-50">
            <h3 className="text-lg font-serif-luxury font-bold text-white">
              {filteredGallery[lightboxIndex].title}
            </h3>
            <p className="text-xs text-[#D4AF37] font-mono mt-0.5">
              {filteredGallery[lightboxIndex].tags}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
