import React, { useState } from 'react';
import { Search, ShoppingCart, Star, ChevronRight, Heart, Check, Truck, Shield, ArrowRight, Quote, Menu, X, Trash2 } from 'lucide-react';

// Product data based on user specific pricing
const catalog = [
  { id: 1, name: 'Premium Wired Earbuds', price: 7.00, oldPrice: null, rating: 5, image: '/images/Gemini_Generated_Image_5i9izx5i9izx5i9i.png', category: 'Audio', tag: 'Trending' },
  { id: 2, name: '5ft Lightning Cable', price: 3.00, oldPrice: null, rating: 4, image: '/images/Gemini_Generated_Image_6vh5xj6vh5xj6vh5.png', category: 'Accessories', tag: 'Essentials' },
  { id: 3, name: '5ft USB-C Cable', price: 3.00, oldPrice: null, rating: 5, image: '/images/type_c_cable.png', category: 'Accessories', tag: 'Best Seller' },
  { id: 4, name: 'Dual-USB Car Adapter', price: 3.00, oldPrice: null, rating: 4, image: '/images/car_adapter.png', category: 'Accessories', tag: '' },
  { id: 5, name: 'Dual-USB House Adapter', price: 3.00, oldPrice: null, rating: 5, image: '/images/house_adapter.png', category: 'Accessories', tag: '' },
  { id: 6, name: 'Complete Retail Display', price: 585.00, oldPrice: 760.00, rating: 5, image: '/images/display_bundle.png', category: 'Retail Bundles', tag: 'Huge Savings' },
];

const topSellingProducts = catalog.slice(0, 4);

const testimonials = [
  { id: 1, name: 'Jaysheel', role: 'Verified Retailer', text: 'The complete display bundle is an amazing deal. Everything at $3 makes it so easy to sell. Earbuds are high quality!', avatar: 'J' },
  { id: 2, name: 'Miren', role: 'Regular Customer', text: 'Stocked up my entire family with these cables and house adapters. Unbeatable $3 price point. Five stars!', avatar: 'M' },
  { id: 3, name: 'Prisha', role: 'Store Owner', text: 'Fast shipping and the countertop display looks incredible in my store. Highly recommended.', avatar: 'P' },
];

const StarRating = ({ rating }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map(i => (
      <Star key={i} size={14} className={i <= rating ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'} />
    ))}
  </div>
);

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [cart, setCart] = useState([]);

  const filters = ['All', 'Audio', 'Accessories', 'Retail Bundles'];

  const filteredProducts = activeFilter === 'All' 
    ? catalog 
    : catalog.filter(p => p.category === activeFilter);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    alert(`Thank you for your order! Total: $${cartTotal.toFixed(2)}`);
    setCart([]);
    setCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ─── CART SLIDEOVER ─── */}
      {cartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col pt-6 pb-8 px-6 overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif-display text-gray-900">Your Cart</h2>
              <button onClick={() => setCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={24} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                <ShoppingCart size={48} className="mb-4 text-gray-300" />
                <p>Your cart is empty.</p>
                <button onClick={() => setCartOpen(false)} className="mt-6 font-medium text-amber-600 hover:text-amber-700">Continue Shopping</button>
              </div>
            ) : (
              <>
                <div className="flex-1 flex flex-col gap-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-4 border-b border-gray-100 pb-6">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl bg-gray-50 border border-gray-100" />
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <h3 className="font-semibold text-gray-900 text-sm max-w-[180px]">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500"><Trash2 size={16} /></button>
                        </div>
                        <p className="text-amber-600 font-bold mt-1">${item.price.toFixed(2)}</p>
                        
                        <div className="flex justify-between items-center mt-3">
                          <div className="flex items-center border border-gray-200 rounded-lg">
                            <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 hover:bg-gray-50 text-gray-600">-</button>
                            <span className="px-3 py-1 text-sm font-medium border-x border-gray-200">{item.qty}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 hover:bg-gray-50 text-gray-600">+</button>
                          </div>
                          <p className="font-semibold text-gray-900">${(item.price * item.qty).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <button onClick={handleCheckout} className="w-full bg-gray-900 text-white py-4 rounded-xl font-medium text-lg hover:bg-gray-800 transition-colors shadow-lg">
                    Checkout Now
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ─── NAVBAR ─── */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <a href="#" className="font-serif-display text-2xl tracking-tight text-gray-900">TruGoods</a>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="nav-link">Home</a>
            <a href="#top-selling" className="nav-link">Shop</a>
            <a href="#all-products" className="nav-link">Bulk Offers</a>
            <a href="#testimonials" className="nav-link">Reviews</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition"><Search size={20} className="text-gray-600" /></button>
            <button onClick={() => setCartOpen(true)} className="p-2 hover:bg-gray-100 rounded-full transition relative">
              <ShoppingCart size={20} className="text-gray-600" />
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-amber-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                  {cartItemCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
            <a href="#" className="nav-link text-base border-b border-gray-50 pb-2">Home</a>
            <a href="#top-selling" className="nav-link text-base border-b border-gray-50 pb-2">Shop</a>
            <a href="#all-products" className="nav-link text-base border-b border-gray-50 pb-2">Bulk Offers</a>
            <a href="#testimonials" className="nav-link text-base">Reviews</a>
          </div>
        )}
      </nav>

      {/* ─── HERO SECTION ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50/60 via-white to-sky-50/40">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 flex flex-col lg:flex-row items-center gap-12">
          {/* Left: Text */}
          <div className="flex-1 max-w-xl z-10">
            <p className="text-sm font-medium text-amber-600 mb-4 tracking-wider uppercase">Premium Accessories</p>
            <h1 className="font-serif-display text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.15] text-gray-900 mb-6">
              High-Quality Mobile <br />
              <span className="italic text-amber-600">Essentials</span> at <br />
              Unbeatable Prices
            </h1>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
              From $3 braided cables to our $585 complete retail display bundles. Everything you need, exactly when you need it.
            </p>
            <div className="flex items-center gap-4">
              <a href="#all-products" className="inline-flex items-center gap-2 bg-gray-900 text-white px-7 py-3.5 rounded-full font-medium hover:bg-gray-800 transition-colors group shadow-lg shadow-gray-900/20">
                Shop Catalog
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right: Image Grid */}
          <div className="flex-1 relative w-full max-w-lg">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-[3/4] bg-white border border-gray-100">
                  <img src="/images/type_c_cable.png" alt="USB-C Cable" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-md aspect-square bg-gray-50 border border-gray-100 p-4">
                  <img src="/images/Gemini_Generated_Image_5i9izx5i9izx5i9i.png" alt="Earbuds" className="w-full h-full object-cover rounded-2xl" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-3xl overflow-hidden shadow-md aspect-square bg-white border border-gray-100 p-4">
                  <img src="/images/house_adapter.png" alt="Wall Charger" className="w-full h-full object-cover rounded-2xl" />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-xl aspect-[3/4] bg-gray-50 border border-gray-100">
                  <img src="/images/display_bundle.png" alt="Complete Display" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -top-4 right-4 bg-white rounded-xl py-3 px-5 shadow-xl border border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex flex-col items-center justify-center text-amber-600 font-black leading-none">
                <span className="text-[10px]">$</span>
                <span className="text-lg">3</span>
              </div>
              <div><p className="text-sm font-bold text-gray-900">Any Cable</p><p className="text-xs text-gray-500">Or Adapter</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CATEGORY CARDS ─── */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Premium Earbuds', subtitle: 'Only $7.00', color: 'from-amber-400 to-orange-500', img: '/images/Gemini_Generated_Image_5i9izx5i9izx5i9i.png' },
            { title: 'Charging Cables', subtitle: 'Lightning & USB-C', color: 'from-sky-400 to-blue-500', img: '/images/type_c_cable.png' },
            { title: 'Full Retail Display', subtitle: 'Bundle for $585', color: 'from-violet-400 to-purple-500', img: '/images/display_bundle.png' },
          ].map((card, i) => (
            <div key={i} className="category-card h-52 md:h-60" onClick={() => window.location.href='#all-products'}>
              <img src={card.img} alt={card.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className={`absolute inset-0 bg-gradient-to-tr ${card.color} opacity-60 group-hover:opacity-70 transition-opacity z-[1]`}></div>
              <div className="absolute bottom-0 left-0 p-6 z-10 text-white">
                <p className="text-sm font-medium opacity-90">{card.subtitle}</p>
                <h3 className="text-2xl font-bold mt-1 shadow-black">{card.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── MARQUEE ─── */}
      <div className="border-y border-gray-100 py-4 overflow-hidden bg-gray-50">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12">
          {Array(4).fill(null).map((_, i) => (
            <React.Fragment key={i}>
              <span className="text-lg font-serif-display text-gray-300">●</span>
              <span className="text-sm font-bold text-gray-500 tracking-wide uppercase">ALL ADAPTERS & WIRES AT $3</span>
              <span className="text-lg font-serif-display text-gray-300">●</span>
              <span className="text-sm font-bold text-gray-500 tracking-wide uppercase">PREMIUM EARBUDS ONLY $7</span>
              <span className="text-lg font-serif-display text-gray-300">●</span>
              <span className="text-sm font-bold text-gray-500 tracking-wide uppercase">FULL DISPLAY STAND $585</span>
              <span className="text-lg font-serif-display text-gray-300">●</span>
              <span className="text-sm font-bold text-gray-500 tracking-wide uppercase">FAST SHIPPING OPTIONS</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ─── TOP SELLING PRODUCTS ─── */}
      <section id="top-selling" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-sm font-medium text-amber-600 mb-2 tracking-wider uppercase">Hot Deals</p>
            <h2 className="font-serif-display text-3xl md:text-4xl text-gray-900">
              Top-Selling <br/>Accessories
            </h2>
          </div>
          <a href="#all-products" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-1">
            View all <ChevronRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {topSellingProducts.map(product => (
            <div key={product.id} className="group flex flex-col h-full bg-white rounded-2xl p-4 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="relative bg-gray-50 rounded-xl overflow-hidden aspect-square mb-4">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 mix-blend-multiply" />
                {product.tag && (
                  <span className="absolute top-3 left-3 bg-amber-500 text-white text-[10px] uppercase tracking-wide font-bold px-3 py-1 rounded-full">{product.tag}</span>
                )}
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <StarRating rating={product.rating} />
                  <h3 className="font-semibold text-gray-900 text-base mt-2">{product.name}</h3>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-amber-600 font-bold text-lg">${product.price.toFixed(2)}</p>
                  <button onClick={() => addToCart(product)} className="w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors shadow-md">
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section id="why-us" className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Image column */}
            <div className="relative rounded-3xl overflow-hidden h-[400px] md:h-[480px] bg-white border border-gray-200 shadow-sm p-4">
              <img src="/images/display_bundle.png" alt="Retail Display Stand" className="w-full h-full object-cover rounded-2xl" />
              <div className="absolute inset-4 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent rounded-2xl"></div>
              <div className="absolute bottom-10 left-10">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 flex items-center gap-3 shadow-xl">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Check size={20} className="text-green-600 font-bold" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Massive Margin Potential</p>
                    <p className="text-xs text-gray-500">Retail displays in stock</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Text column */}
            <div>
              <p className="text-sm font-medium text-amber-600 mb-3 tracking-wider uppercase">Unbeatable Value</p>
              <h2 className="font-serif-display text-3xl md:text-4xl text-gray-900 mb-8 leading-tight">
                Everything you need <br/>for your store front
              </h2>
              <div className="space-y-6">
                {[
                  { title: 'Incredible Pricing', desc: 'All adapters and charging wires are flat $3 each.' },
                  { title: 'Premium Earbuds', desc: 'High-quality wired earbuds for only $7 each.' },
                  { title: 'Retail Display Bundle', desc: 'Get the full countertop display for $585 (was $760). Everything inside is effectively $3 including earbuds!' },
                  { title: 'Fast Restocking', desc: 'Quick shipping ensures your shelves are never empty.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check size={16} className="text-amber-600 font-bold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg mb-1">{item.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ALL PRODUCTS ─── */}
      <section id="all-products" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <p className="text-sm font-medium text-amber-600 mb-2 tracking-wider uppercase">Full Inventory</p>
            <h2 className="font-serif-display text-3xl md:text-4xl text-gray-900">Shop Catalog</h2>
          </div>
          <div className="flex gap-2 flex-wrap">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all ${
                  activeFilter === f 
                    ? 'bg-gray-900 text-white shadow-md' 
                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card flex flex-col h-full bg-white border border-gray-100 hover:border-amber-200">
              <div className="relative bg-gray-50 aspect-[4/3] overflow-hidden p-6 flex flex-col justify-center items-center group cursor-pointer">
                <img src={product.image} alt={product.name} className="max-h-full object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-lg mix-blend-multiply" />
                {product.oldPrice && (
                  <span className="absolute top-4 right-4 bg-red-500 text-white text-[11px] font-bold px-3 py-1 rounded-full tracking-wider uppercase">Sale</span>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between bg-white z-10">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-900 text-lg pr-4 leading-tight">{product.name}</h3>
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</p>
                      {product.oldPrice && (
                        <p className="text-sm text-gray-400 line-through">${product.oldPrice.toFixed(2)}</p>
                      )}
                    </div>
                  </div>
                  <StarRating rating={product.rating} />
                  
                  {product.category === 'Retail Bundles' && (
                    <p className="text-xs text-amber-600 font-bold mt-3 bg-amber-50 inline-block px-2 py-1 rounded">Includes earbuds + all cables at $3/ea</p>
                  )}
                </div>
                
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full mt-6 py-3.5 border-2 border-gray-900 rounded-xl font-bold text-gray-900 hover:bg-gray-900 hover:text-white transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section id="testimonials" className="bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-amber-600 mb-2 tracking-wider uppercase">Testimonials</p>
            <h2 className="font-serif-display text-3xl md:text-4xl text-gray-900">Our happy clients</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(t => (
              <div key={t.id} className="bg-white rounded-[2rem] p-8 shadow-xl shadow-amber-100 border border-white">
                <div className="flex text-amber-400 mb-6 gap-0.5">
                  <Star size={18} className="fill-amber-400" />
                  <Star size={18} className="fill-amber-400" />
                  <Star size={18} className="fill-amber-400" />
                  <Star size={18} className="fill-amber-400" />
                  <Star size={18} className="fill-amber-400" />
                </div>
                <p className="text-gray-700 font-medium leading-relaxed mb-8">{t.text}</p>
                <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                  <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center font-serif-display text-white text-xl">{t.avatar}</div>
                  <div>
                    <p className="font-bold text-gray-900 text-base">{t.name}</p>
                    <p className="text-sm font-medium text-amber-600">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-gray-950 text-gray-400">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
            <div className="col-span-2">
              <h4 className="font-serif-display text-3xl text-white mb-6">TruGoods</h4>
              <p className="text-sm leading-relaxed max-w-sm mb-6">Your premier distributor for high-quality, high-margin mobile accessories and retail displays.</p>
              <div className="flex items-center gap-4 text-white">
                <div className="bg-white/10 p-2.5 rounded-full"><a href="#"><Shield size={20} /></a></div>
                <div className="bg-white/10 p-2.5 rounded-full"><a href="#"><Truck size={20} /></a></div>
              </div>
            </div>
            {[
              { heading: 'Products', links: ['Charging Cables', 'Airbuds', 'Adapters', 'Complete Display'] },
              { heading: 'Company', links: ['About Us', 'Wholesale Pricing', 'Partners', 'Contact'] },
              { heading: 'Support', links: ['Help Center', 'Shipping', 'Returns', 'Terms of Service'] },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="text-white font-bold text-base mb-6">{col.heading}</h4>
                <ul className="space-y-3.5">
                  {col.links.map((link, j) => (
                    <li key={j}><a href="#" className="text-sm hover:text-white transition-colors flex items-center gap-2">
                      <span className="w-1 h-1 bg-amber-500 rounded-full"></span> {link}
                    </a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">© 2026 TruGoods Accessories. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
