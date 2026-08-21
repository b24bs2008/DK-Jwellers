import React, { useState } from 'react';
import { X, Shield, Lock, PlusCircle, Trash2, Eye, EyeOff, CheckCircle2, Image as ImageIcon, Sparkles, LogOut, Package } from 'lucide-react';
import { JewelleryProduct } from '../types';

interface OwnerAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: JewelleryProduct[];
  onAddProduct: (newProd: JewelleryProduct) => void;
  onDeleteProduct: (id: string) => void;
  onToggleVisibility: (id: string) => void;
}

export const OwnerAdminModal: React.FC<OwnerAdminModalProps> = ({
  isOpen,
  onClose,
  products,
  onAddProduct,
  onDeleteProduct,
  onToggleVisibility,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);

  // New product form state
  const [name, setName] = useState('');
  const [category, setCategory] = useState<any>('bridal');
  const [purity, setPurity] = useState('22K (916 BIS Hallmarked)');
  const [weightGrams, setWeightGrams] = useState('');
  const [price, setPrice] = useState('');
  const [priceOnRequest, setPriceOnRequest] = useState(true);
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [isNewArrival, setIsNewArrival] = useState(true);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default Owner Master PIN for DK Jewellers Rajkot: 916916 or 1234
    if (pin === '916916' || pin === '1234' || pin === '823830') {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newProd: JewelleryProduct = {
      id: `dk-owner-${Date.now()}`,
      name: name.trim(),
      category,
      purity,
      weightGrams: parseFloat(weightGrams) || 0,
      price: price ? parseFloat(price) : undefined,
      priceOnRequest,
      images: [
        imageUrl.trim() ||
          'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=1000',
      ],
      description: description.trim() || 'Exclusive handcrafted luxury piece from DK Jewellers, Rajkot.',
      isNewArrival,
      isFeatured: true,
      isVisible: true,
      dateAdded: new Date().toISOString().split('T')[0],
      isOwnerUploaded: true,
    };

    onAddProduct(newProd);

    // Reset form
    setName('');
    setWeightGrams('');
    setPrice('');
    setImageUrl('');
    setDescription('');
    alert('Jewellery piece added to DK Jewellers live showcase successfully!');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0f0f14] border border-[#D4AF37]/50 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 my-8 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!isAuthenticated ? (
          /* Login Screen */
          <div className="max-w-md mx-auto py-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full gold-gradient-bg flex items-center justify-center text-black font-bold mx-auto shadow-xl">
              <Shield className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-serif-luxury font-bold text-white">
                DK Jewellers Owner Portal
              </h3>
              <p className="text-zinc-400 text-xs mt-1">
                Authorized showroom management for Rajkot Palace Road desk.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-2">
                  Enter Master Showroom PIN
                </label>
                <div className="relative">
                  <input
                    type="password"
                    maxLength={6}
                    value={pin}
                    onChange={(e) => {
                      setPin(e.target.value);
                      setPinError(false);
                    }}
                    placeholder="Enter PIN (e.g. 916916)"
                    className="w-full px-4 py-3 rounded-xl bg-[#181822] border border-[#D4AF37]/30 text-white text-center font-mono text-lg tracking-widest focus:outline-none focus:border-[#D4AF37]"
                  />
                  <Lock className="w-4 h-4 text-zinc-500 absolute right-4 top-1/2 -translate-y-1/2" />
                </div>
                {pinError && (
                  <p className="text-rose-400 text-xs mt-1.5 font-medium">
                    Incorrect PIN. Try showroom default: 916916
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider shadow-lg hover:brightness-110"
              >
                Access Owner Controls
              </button>
            </form>

            <div className="p-3 rounded-xl bg-[#14141d] border border-zinc-800 text-[11px] text-zinc-400">
              Showroom Support Hotline: <span className="font-mono text-[#F3E5AB]">+91 8238301782</span>
            </div>
          </div>
        ) : (
          /* Owner Dashboard */
          <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold uppercase mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Authenticated as Showroom Manager</span>
                </div>
                <h3 className="text-2xl font-serif-luxury font-bold text-white">
                  Jewellery Vault &amp; Live Catalog Management
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsAuthenticated(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#181822] border border-zinc-700 text-xs text-zinc-300 hover:text-white"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>

            {/* Section 1: Add New Jewellery */}
            <div className="p-6 rounded-2xl bg-[#14141c] border border-[#D4AF37]/30 space-y-4">
              <h4 className="font-serif-luxury font-bold text-white text-lg flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-[#D4AF37]" />
                <span>Add New Jewellery Piece to Showcase</span>
              </h4>

              <form onSubmit={handleCreateProduct} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Royal Rajkot 22K Bridal Haar"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#1a1a24] border border-zinc-700 text-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">
                      Category *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#1a1a24] border border-zinc-700 text-white text-xs"
                    >
                      <option value="bridal">Bridal Collection</option>
                      <option value="gold">Gold Jewellery</option>
                      <option value="diamond">Diamond Jewellery</option>
                      <option value="silver">Silver Utensils & Ornaments</option>
                      <option value="wedding">Wedding Collection</option>
                      <option value="temple">Temple Jewellery</option>
                      <option value="mens">Men&apos;s Jewellery</option>
                      <option value="dailyWear">Daily Wear</option>
                      <option value="kids">Kids Jewellery</option>
                      <option value="custom">Custom Jewellery</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">
                      Purity Benchmark
                    </label>
                    <input
                      type="text"
                      value={purity}
                      onChange={(e) => setPurity(e.target.value)}
                      placeholder="22K (916 BIS Hallmarked)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#1a1a24] border border-zinc-700 text-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">
                      Weight in Grams
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={weightGrams}
                      onChange={(e) => setWeightGrams(e.target.value)}
                      placeholder="e.g. 45.8"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#1a1a24] border border-zinc-700 text-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">
                      Price in INR (Optional)
                    </label>
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => {
                        setPrice(e.target.value);
                        setPriceOnRequest(!e.target.value);
                      }}
                      placeholder="Leave blank for 'Price on Request'"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#1a1a24] border border-zinc-700 text-white text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/... or uploaded link"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1a1a24] border border-zinc-700 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">
                    Artisan Description &amp; Making Details
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Detailed craftsmanship, hallmarking certificates, design inspiration..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1a1a24] border border-zinc-700 text-white text-xs"
                  />
                </div>

                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={isNewArrival}
                      onChange={(e) => setIsNewArrival(e.target.checked)}
                      className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37]"
                    />
                    <span>Highlight as New Arrival</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider hover:brightness-110"
                >
                  Publish Piece to Website
                </button>
              </form>
            </div>

            {/* Section 2: Manage Existing Pieces */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-serif-luxury font-bold text-white text-lg flex items-center gap-2">
                  <Package className="w-5 h-5 text-[#D4AF37]" />
                  <span>Current Live Pieces ({products.length})</span>
                </h4>
              </div>

              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {products.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-[#14141c] border border-zinc-800 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover bg-black"
                      />
                      <div>
                        <h5 className="font-semibold text-white">{item.name}</h5>
                        <p className="text-zinc-400 text-[11px]">
                          {item.category.toUpperCase()} • {item.purity} • {item.weightGrams}g
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleVisibility(item.id)}
                        className={`p-2 rounded-lg border transition-colors ${
                          item.isVisible
                            ? 'bg-[#1a1a24] text-emerald-400 border-zinc-700'
                            : 'bg-zinc-900 text-zinc-600 border-zinc-800'
                        }`}
                        title={item.isVisible ? 'Visible on website' : 'Hidden from website'}
                      >
                        {item.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteProduct(item.id)}
                        className="p-2 rounded-lg bg-red-950/40 border border-red-800/40 text-red-400 hover:bg-red-900/60"
                        title="Delete piece"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
