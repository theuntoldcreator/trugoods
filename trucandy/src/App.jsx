import React, { useState } from 'react';
import { Search, ShoppingCart, Star, ChevronRight, Heart, Check, Truck, Shield, ArrowRight, Quote, Menu, X, Trash2, Gift } from 'lucide-react';

// Product data for TruCandy
const catalog = [
  { id: 1, name: 'Surprise Toy Egg', price: 3.50, oldPrice: null, rating: 5, image: '/images/surprise_egg.png', category: 'Novelty Candy', tag: 'Trending' },
  { id: 2, name: 'Retro Bubblegum Dispenser', price: 12.00, oldPrice: 15.00, rating: 4, image: '/images/bubblegum_dispenser.png', category: 'Toys & Dispensers', tag: 'Classic' },
  { id: 3, name: 'Rainbow Gummy & Toy Mix Jar', price: 9.99, oldPrice: null, rating: 5, image: '/images/gummy_bear_mix.png', category: 'Gummies', tag: 'Best Seller' },
  { id: 4, name: 'Deluxe Sweet Surprise Box', price: 35.00, oldPrice: 45.00, rating: 5, image: '/images/sweet_bundle.png', category: 'Bundles', tag: 'Great Gift' },
];

const topSellingProducts = catalog;

const testimonials = [
  { id: 1, name: 'Sarah L.', role: 'Mom of two', text: 'My kids absolutely loved the Deluxe Sweet Surprise Box! The toys were fantastic and the candy was super fresh. A weekly treat for sure!', avatar: 'S' },
  { id: 2, name: 'Mark D.', role: 'Party Planner', text: 'The Rainbow Gummy & Toy Mix Jars make the perfect party favors. Bright, colorful, and a huge hit with the kids (and adults!).', avatar: 'M' },
  { id: 3, name: 'Emily R.', role: 'Candy Enthusiast', text: 'Nothing beats the nostalgia of the Retro Bubblegum Dispenser. It looks amazing on my desk, and the gumballs are delicious!', avatar: 'E' },
];

const StarRating = ({ rating }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map(i => (
      <Star key={i} size={14} className={i <= rating ? 'fill-pink-400 text-pink-400' : 'fill-gray-200 text-gray-200'} />
    ))}
  </div>
);

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [cart, setCart] = useState([]);

  const filters = ['All', 'Novelty Candy', 'Toys & Dispensers', 'Gummies', 'Bundles'];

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
    alert(`Thank you for your sweet order! Total: $${cartTotal.toFixed(2)}`);
    setCart([]);
    setCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-white selection:bg-pink-200 selection:text-pink-900">
      {/* ─── CART SLIDEOVER ─── */}
      {cartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="fixed inset-0 bg-pink-900/20 backdrop-blur-sm" onClick={() => setCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col pt-6 pb-8 px-6 overflow-y-auto animate-in slide-in-from-right duration-300 border-l border-pink-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-serif-display text-pink-500 flex items-center gap-2">
                <ShoppingCart size={28} /> Sweet Cart
              </h2>
              <button onClick={() => setCartOpen(false)} className="p-2 text-pink-400 hover:bg-pink-50 hover:text-pink-600 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-pink-300">
                <Gift size={64} className="mb-4 text-pink-200 drop-shadow-sm" />
                <p className="text-lg font-medium text-pink-400">Your cart is empty.</p>
                <p className="text-sm text-pink-300 mb-6 text-center mt-2 max-w-[200px]">Fill it up with sweet treats and fun toys!</p>
                <button onClick={() => setCartOpen(false)} className="font-bold text-white bg-pink-500 hover:bg-pink-600 px-6 py-2 rounded-full transition-colors shadow-sm shadow-pink-200">Start Shopping</button>
              </div>
            ) : (
              <>
                <div className="flex-1 flex flex-col gap-6 w-full">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-4 border-b border-pink-50 pb-6">
                      <div className="w-24 h-24 bg-pink-50/50 rounded-2xl p-2 border border-pink-100/50 flex items-center justify-center shadow-sm">
                        <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="font-bold text-gray-800 text-sm max-w-[170px] leading-snug">{item.name}</h3>
                            <button onClick={() => removeFromCart(item.id)} className="text-pink-300 hover:text-red-500 transition-colors bg-pink-50 hover:bg-red-50 p-1.5 rounded-full"><Trash2 size={16} /></button>
                          </div>
                          <p className="text-pink-500 font-extrabold mt-1 text-lg">${item.price.toFixed(2)}</p>
                        </div>
                        
                        <div className="flex justify-between items-center mt-2 bg-pink-50/50 rounded-xl px-2 py-1.5 border border-pink-100/50">
                          <div className="flex items-center gap-2">
                            <button onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 flex items-center justify-center bg-white text-pink-500 hover:bg-pink-100 rounded-md font-bold text-lg shadow-sm leading-none">-</button>
                            <span className="w-6 text-center text-sm font-bold text-gray-800">{item.qty}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 flex items-center justify-center bg-white text-pink-500 hover:bg-pink-100 rounded-md font-bold text-lg shadow-sm leading-none">+</button>
                          </div>
                          <p className="font-bold text-gray-800">${(item.price * item.qty).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-pink-100">
                  <div className="flex justify-between text-xl font-black text-gray-800 mb-6 bg-pink-50 px-4 py-3 rounded-2xl border border-pink-100">
                    <span>Subtotal</span>
                    <span className="text-pink-600">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button onClick={handleCheckout} className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-2xl font-bold text-xl hover:from-pink-600 hover:to-purple-600 transition-colors shadow-lg shadow-pink-200 flex items-center justify-center gap-2">
                    <Gift size={20} /> Checkout & Unwrap Joy
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ─── NAVBAR ─── */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-pink-50 shadow-sm shadow-pink-500/5">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
          <a href="#" className="font-serif-display text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
            TruCandy<span className="text-2xl ml-1">🍬</span>
          </a>
          
          <div className="hidden md:flex items-center gap-8 bg-pink-50/50 px-6 py-2.5 rounded-full border border-pink-100/50">
            <a href="#" className="text-pink-900 font-bold hover:text-pink-500 transition-colors">Home</a>
            <a href="#top-selling" className="text-gray-600 font-medium hover:text-pink-500 transition-colors">Shop Sweets</a>
            <a href="#all-products" className="text-gray-600 font-medium hover:text-pink-500 transition-colors">Toys</a>
            <a href="#testimonials" className="text-gray-600 font-medium hover:text-pink-500 transition-colors">Happy Kids</a>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2.5 text-pink-400 bg-pink-50 hover:bg-pink-100 hover:text-pink-600 rounded-full transition-colors"><Search size={20} /></button>
            <button onClick={() => setCartOpen(true)} className="p-2.5 text-pink-400 bg-pink-50 hover:bg-pink-100 hover:text-pink-600 rounded-full transition-colors relative">
              <ShoppingCart size={20} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-[11px] font-black rounded-full flex items-center justify-center shadow-sm shadow-pink-300">
                  {cartItemCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2.5 text-pink-400 bg-pink-50 rounded-full" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-pink-50 px-6 py-4 flex flex-col gap-4 shadow-xl">
            <a href="#" className="text-lg font-bold text-pink-500 border-b border-pink-50 pb-3">Home</a>
            <a href="#top-selling" className="text-lg font-bold text-gray-700 border-b border-pink-50 pb-3">Shop Sweets</a>
            <a href="#all-products" className="text-lg font-bold text-gray-700 border-b border-pink-50 pb-3">Toys</a>
            <a href="#testimonials" className="text-lg font-bold text-gray-700">Happy Kids</a>
          </div>
        )}
      </nav>

      {/* ─── HERO SECTION ─── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-pink-50/80 via-white to-purple-50/30 w-full pt-10 pb-24 border-b border-pink-100/50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16 relative">
          
          {/* Decorative shapes behind text */}
          <div className="absolute top-10 left-0 w-64 h-64 bg-pink-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
          <div className="absolute bottom-0 left-[30%] w-72 h-72 bg-purple-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
          
          {/* Left: Text */}
          <div className="flex-1 max-w-xl z-10 pt-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 text-pink-600 font-bold text-sm tracking-wide mb-6 border border-pink-200 shadow-sm">
               New Arrivals 🍭 
            </div>
            <h1 className="font-serif-display text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.1] text-gray-900 mb-6 drop-shadow-sm">
              Discover a <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">World of</span> <br />
              Sweet Joy
            </h1>
            <p className="text-gray-600 text-lg md:text-xl mb-10 leading-relaxed max-w-lg font-medium">
              Explore our magical collection of candy toys, surprise eggs, and sweet treats. The perfect fun for kids of all ages!
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#all-products" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-pink-600 hover:to-purple-600 transition-all shadow-xl shadow-pink-500/20 hover:scale-105 group border-2 border-transparent">
                Shop Sweet Deals
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#top-selling" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-pink-600 bg-pink-50 border-2 border-pink-200 hover:bg-pink-100 transition-all">
                Trending Toys
              </a>
            </div>
          </div>

          {/* Right: Immersive Image with cutouts */}
          <div className="flex-1 relative w-full lg:max-w-[55%] z-10 flex justify-center lg:justify-end mt-12 lg:mt-0">
             <div className="relative w-full aspect-square max-w-[600px] bg-white rounded-[3rem] p-4 shadow-2xl shadow-pink-500/10 border-4 border-pink-50 overflow-hidden group">
                <img src="/images/candy_hero.png" alt="Candy Wonderland" className="w-full h-full object-cover rounded-[2.5rem] group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-t from-pink-500/20 to-transparent mix-blend-overlay"></div>
             </div>
             
             {/* Floating badge */}
             <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-pink-100 flex items-center gap-4 animate-bounce">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center text-white transform rotate-3">
                  <Heart size={28} className="fill-white" />
                </div>
                <div>
                  <p className="text-2xl font-black text-gray-800 leading-none">10k+</p>
                  <p className="text-sm font-bold text-pink-500">Happy Kids</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* ─── MARQUEE ─── */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 py-3 overflow-hidden shadow-inner">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 font-black">
          {Array(6).fill(null).map((_, i) => (
            <React.Fragment key={i}>
              <span className="text-xl text-white/50">★</span>
              <span className="text-sm text-white tracking-widest uppercase">FREE SHIPPING OVER $30</span>
              <span className="text-xl text-white/50">★</span>
              <span className="text-sm text-white tracking-widest uppercase">100% FUN GUARANTEED</span>
              <span className="text-xl text-white/50">★</span>
              <span className="text-sm text-white tracking-widest uppercase">DELICIOUS TREATS</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ─── CATEGORY PROMOS ─── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Surprise Eggs', subtitle: 'Toys inside!', color: 'bg-pink-100 text-pink-600', border: 'border-pink-200', img: '/images/surprise_egg.png' },
            { title: 'Retro Dispensers', subtitle: 'Classic fun', color: 'bg-blue-100 text-blue-600', border: 'border-blue-200', img: '/images/bubblegum_dispenser.png' },
            { title: 'Mega Bundles', subtitle: 'Party ready', color: 'bg-purple-100 text-purple-600', border: 'border-purple-200', img: '/images/sweet_bundle.png' },
          ].map((card, i) => (
            <div key={i} className={`category-card relative h-48 rounded-[2rem] overflow-hidden cursor-pointer flex items-center p-6 ${card.color} border-2 ${card.border} hover:shadow-xl hover:-translate-y-1 transition-all group`} onClick={() => window.location.href='#all-products'}>
              <div className="z-10 w-3/5">
                <span className="bg-white/50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm mb-2 inline-block shadow-sm">
                  {card.subtitle}
                </span>
                <h3 className="text-2xl font-bold leading-tight mt-1 text-gray-900">{card.title}</h3>
              </div>
              <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-48 h-48 drop-shadow-xl group-hover:scale-110 transition-transform duration-500 mix-blend-multiply">
                 <img src={card.img} alt={card.title} className="w-full h-full object-contain" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── ALL PRODUCTS ─── */}
      <section id="all-products" className="bg-gray-50/50 py-24 border-y border-pink-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col text-center mb-16">
            <span className="text-pink-500 font-bold tracking-widest uppercase text-sm mb-2">Treat Yourself</span>
            <h2 className="font-serif-display text-4xl md:text-5xl text-gray-900 drop-shadow-sm">Sweet Shop Collection</h2>
            
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {filters.map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold tracking-wider transition-all shadow-sm ${
                    activeFilter === f 
                      ? 'bg-pink-500 text-white shadow-pink-200 border border-pink-600' 
                      : 'bg-white border-2 border-pink-100 text-gray-600 hover:bg-pink-50 hover:text-pink-500 hover:border-pink-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <div key={product.id} className="group flex flex-col h-full bg-white rounded-3xl p-5 border border-pink-100 shadow-sm hover:shadow-xl hover:shadow-pink-100 hover:border-pink-300 transition-all duration-300 hover:-translate-y-2">
                <div className="relative bg-gradient-to-br from-pink-50 to-blue-50/30 rounded-2xl overflow-hidden aspect-square flex items-center justify-center p-6 border border-pink-50">
                  <img src={product.image} alt={product.name} className="max-h-full object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-xl mix-blend-multiply" />
                  {product.tag && (
                    <span className="absolute top-3 left-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-md">{product.tag}</span>
                  )}
                  {product.oldPrice && (
                    <span className="absolute top-3 right-3 bg-white text-red-500 border border-red-100 text-[11px] font-black uppercase px-2 py-1 rounded-lg">Sale</span>
                  )}
                </div>
                <div className="pt-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-800 text-lg leading-tight">{product.name}</h3>
                    </div>
                    <StarRating rating={product.rating} />
                  </div>
                  
                  <div className="mt-5 flex items-end justify-between">
                    <div>
                      <p className="text-2xl font-black text-pink-500">${product.price.toFixed(2)}</p>
                      {product.oldPrice && (
                        <p className="text-sm text-gray-400 font-bold line-through decoration-2 decoration-gray-300">${product.oldPrice.toFixed(2)}</p>
                      )}
                    </div>
                    <button 
                      onClick={() => addToCart(product)}
                      className="w-12 h-12 bg-pink-100 text-pink-500 rounded-2xl flex items-center justify-center hover:bg-pink-500 hover:text-white transition-all shadow-sm hover:shadow-md hover:rotate-[15deg] transform origin-bottom-right"
                    >
                      <ShoppingCart size={22} className="stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="bg-white border-y border-pink-100">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image column */}
            <div className="relative rounded-[3rem] overflow-hidden h-[450px] bg-gradient-to-tr from-pink-100 to-purple-50 p-8 shadow-inner border border-pink-50 flex items-center justify-center">
              <img src="/images/sweet_bundle.png" alt="Candy Box" className="w-full h-full object-contain drop-shadow-2xl mix-blend-multiply hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-pink-500/5 mix-blend-overlay"></div>
              
              <div className="absolute bottom-8 right-8">
                <div className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-2xl border border-pink-100 rotate-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Gift size={24} className="text-purple-500" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-gray-900">Bundles = Savings</p>
                    <p className="text-xs font-bold text-gray-500">Perfect for gifts</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Text column */}
            <div className="pr-8">
              <span className="inline-block bg-pink-100 text-pink-600 font-bold px-4 py-1.5 rounded-full text-xs tracking-widest uppercase mb-4 border border-pink-200">
                The TruCandy Promise
              </span>
              <h2 className="font-serif-display text-4xl md:text-5xl text-gray-900 mb-8 leading-tight">
                Making everyday <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">a little sweeter.</span>
              </h2>
              <div className="space-y-6">
                {[
                  { title: 'Always Fresh Candy', desc: 'We source the freshest gummies, hard candies, and chocolates for our products.' },
                  { title: 'Quality Toys Included', desc: 'Our surprise eggs and bundles feature high-quality, safe, and super fun toys.' },
                  { title: 'Perfect for Parties', desc: 'From individual dispensers to huge sweet boxes, we have party favors sorted.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-5 group">
                    <div className="w-12 h-12 bg-pink-50 rounded-[1rem] flex items-center justify-center flex-shrink-0 group-hover:bg-pink-500 group-hover:rotate-12 transition-all border border-pink-100">
                      <Check size={20} className="text-pink-500 group-hover:text-white transition-colors stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-gray-900 text-xl mb-1">{item.title}</h4>
                      <p className="text-gray-600 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section id="testimonials" className="bg-gradient-to-br from-pink-50 via-white to-blue-50/30 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
          <div className="text-center mb-16">
            <span className="text-pink-500 font-bold tracking-widest uppercase text-sm mb-2">Happy Customers</span>
            <h2 className="font-serif-display text-4xl md:text-5xl text-gray-900">Smiles all around</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={t.id} className={`bg-white rounded-[2.5rem] p-8 shadow-xl shadow-pink-100/50 border border-pink-50 relative ${i%2!==0 ? 'md:translate-y-8' : ''}`}>
                <div className="absolute top-8 right-8 opacity-10">
                  <Quote size={64} className="text-pink-500" />
                </div>
                <div className="flex text-pink-400 mb-6 gap-1 relative z-10">
                  <Star size={20} className="fill-pink-400" />
                  <Star size={20} className="fill-pink-400" />
                  <Star size={20} className="fill-pink-400" />
                  <Star size={20} className="fill-pink-400" />
                  <Star size={20} className="fill-pink-400" />
                </div>
                <p className="text-gray-700 font-medium text-lg leading-relaxed mb-8 relative z-10">"{t.text}"</p>
                <div className="flex items-center gap-4 pt-6 border-t border-pink-50">
                  <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-orange-400 rounded-[1.2rem] flex items-center justify-center font-black text-white text-2xl shadow-md">{t.avatar}</div>
                  <div>
                    <p className="font-black text-gray-900 text-lg">{t.name}</p>
                    <p className="text-sm font-bold text-pink-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-gray-900 text-pink-100/70 border-t-8 border-pink-500 relative">
        {/* Wavy top edge using css clipping or svg would be nice, but border handles it cleanly */}
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2">
              <h4 className="font-serif-display text-4xl font-black text-white mb-6">TruCandy🍬</h4>
              <p className="text-base font-medium leading-relaxed max-w-sm mb-8 text-gray-400">Delivering joyful moments through delicious candy and playful surprise toys right to your door.</p>
              <div className="flex items-center gap-4">
                <div className="bg-white/10 p-3 rounded-2xl hover:bg-pink-500 hover:text-white transition-colors cursor-pointer text-white"><Shield size={24} /></div>
                <div className="bg-white/10 p-3 rounded-2xl hover:bg-pink-500 hover:text-white transition-colors cursor-pointer text-white"><Truck size={24} /></div>
              </div>
            </div>
            {[
              { heading: 'Treats', links: ['View All', 'Surprise Eggs', 'Gummies', 'Bundles'] },
              { heading: 'About', links: ['Our Story', 'Wholesale', 'Sweet Blog', 'Contact'] },
              { heading: 'Help', links: ['FAQ', 'Shipping Info', 'Returns', 'Allergy Info'] },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="text-white font-black text-lg mb-6 tracking-wide">{col.heading}</h4>
                <ul className="space-y-4">
                  {col.links.map((link, j) => (
                    <li key={j}><a href="#" className="font-medium hover:text-pink-400 transition-colors flex items-center gap-2">
                      <span className="text-pink-500">▶</span> {link}
                    </a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="font-medium text-gray-500">© 2026 TruCandy Toys. All rights reserved.</p>
            <div className="flex gap-8 font-medium">
              <a href="#" className="text-gray-500 hover:text-white">Privacy</a>
              <a href="#" className="text-gray-500 hover:text-white">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
