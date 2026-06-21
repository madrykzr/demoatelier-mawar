/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'motion/react';
import { Page, Palette, Product } from './types';
import { products } from './data';

// Page Views
import HomeView from './components/pages/HomeView';
import ProductDetailView from './components/pages/ProductDetailView';
import ContactView from './components/pages/ContactView';

// Core interactive components
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import PageTransitionOverlay from './components/PageTransitionOverlay';

// Lucide Icons
import { 
  Menu, 
  X, 
  ShoppingBag, 
  User, 
  Trash2, 
  Plus, 
  Minus, 
  Check, 
  Sparkles, 
  Star, 
  Gift, 
  Truck, 
  ArrowRight,
  ShieldCheck,
  CreditCard
} from 'lucide-react';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activePalette, setActivePalette] = useState<Palette>('rose');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // E-commerce state
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');

  // Loyalty coupon code state
  const [appliedCoupon, setAppliedCoupon] = useState<string>('');
  const [couponDiscount, setCouponDiscount] = useState<number>(0);
  const [couponInput, setCouponInput] = useState<string>('');
  const [couponError, setCouponError] = useState<string>('');

  // Style Quiz state
  const [quizStep, setQuizStep] = useState<number>(1);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizResultProduct, setQuizResultProduct] = useState<Product | null>(null);

  // Checkout form fields (Malaysia context)
  const [checkoutForm, setCheckoutForm] = useState({
    fullName: '',
    email: 'madrykzr@gmail.com',
    phone: '',
    address: '',
    postcode: '',
    city: '',
    state: 'Selangor',
    region: 'West' // West Malaysia or East Malaysia
  });

  // Success Notification banner
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenisInstance = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenisInstance.destroy();
    };
  }, []);

  // Show premium popup toast
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Switch state precisely through transition
  const executeTransition = (action: () => void) => {
    setIsTransitioning(true);
    setMobileMenuOpen(false);
    
    setTimeout(() => {
      action();
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, 400);

    setTimeout(() => {
      setIsTransitioning(false);
    }, 800);
  };

  const handleProductSelect = (product: Product) => {
    executeTransition(() => {
      setSelectedProduct(product);
    });
  };

  // Add item to bag
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    triggerToast(`Added ${product.name} to your Shopping Bag!`);
    setIsCartOpen(true);
  };

  // Adjust bag quantities
  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  // Remote category scrolling navigation
  const handleHeaderCategory = (category: string) => {
    executeTransition(() => {
      setSelectedProduct(null);
    });
    setMobileMenuOpen(false);
    
    // Set active filter
    setActiveCategoryFilter(category);
    
    // Attempt smooth scroll after transition completes
    setTimeout(() => {
      const el = document.getElementById('our-pieces');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 550);
  };

  // Calculate prices
  const getSubtotal = () => {
    return cart.reduce((sum, item) => {
      const numericPrice = parseFloat(item.product.price.replace(/[^\d.]/g, ''));
      return sum + numericPrice * item.quantity;
    }, 0);
  };

  const currentSubtotal = getSubtotal();
  const calculatedDiscount = Math.round(currentSubtotal * couponDiscount);
  const finalTotal = currentSubtotal - calculatedDiscount;

  // Apply discount codes
  const handleApplyCoupon = () => {
    const formatted = couponInput.trim().toUpperCase();
    if (formatted === 'MAWARGRACE10') {
      setAppliedCoupon('MAWARGRACE10');
      setCouponDiscount(0.10);
      setCouponError('');
      triggerToast('10% loyalty discount code applied!');
    } else if (formatted) {
      setCouponError('Invalid coupon code. Try MAWARGRACE10');
    }
  };

  // Style Quiz algorithms
  const handleQuizAnswer = (step: number, answer: string) => {
    const updated = { ...quizAnswers, [step]: answer };
    setQuizAnswers(updated);
    
    if (step < 3) {
      setQuizStep(step + 1);
    } else {
      // Logic recommending product based on answers
      const choiceSil = updated[1]; // Trad, Intricate, Light
      const choiceFab = updated[2]; // Chiffon, Cotton, Silk
      
      let recommended: Product = products[1]; // default Ratna
      if (choiceSil === 'Tudung' || choiceSil === 'Lightweight drapes') {
        recommended = choiceFab === 'Matte Satin Pleated' ? products[3] : products[0]; // Satin Pleat or Aura Chiffon
      } else if (choiceSil === 'Structured & Intricate (Kebaya)') {
        recommended = products[2]; // Melati Kebaya
      } else if (choiceSil === 'Festive celebrations (Raya)') {
        recommended = products[4]; // Saroja Silk Kebarung
      }
      
      setQuizResultProduct(recommended);
      setQuizStep(4);
    }
  };

  const handleResetQuiz = () => {
    setQuizStep(1);
    setQuizAnswers({});
    setQuizResultProduct(null);
  };

  // Place order
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutForm.fullName || !checkoutForm.phone || !checkoutForm.address) {
      triggerToast('Please complete all required fields.');
      return;
    }
    
    setIsOrderPlaced(true);
    setTimeout(() => {
      setCart([]);
      setIsOrderPlaced(false);
      setIsCheckoutOpen(false);
      setIsCartOpen(false);
      triggerToast('Thank you! Your order has been placed successfully.');
    }, 3000);
  };

  return (
    <div className={`theme-${activePalette} min-h-screen flex flex-col relative bg-[#FAF8F5] selection:bg-[#D9A8A0] selection:text-white transition-colors duration-1000`}>
      
      {/* Global Interactive Cursor */}
      <CustomCursor />

      {/* Page view veil transition */}
      <PageTransitionOverlay isTriggered={isTransitioning} />

      {/* Scroll indicator bar */}
      <ScrollProgress />

      {/* Dynamic Overlay Floating Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-10 left-1/2 z-50 bg-[#1E1C1A] text-white px-6 py-3.5 rounded-full font-mono text-[11px] tracking-widest uppercase flex items-center space-x-3 shadow-xl border border-white/10"
          >
            <Sparkles className="w-4 h-4 text-[#D9A8A0] animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LUXURY EDITORIAL HEADER NAVIGATION */}
      <header className="fixed top-0 left-0 right-0 z-30 bg-[#FAF8F5]/85 backdrop-blur-md border-b border-[#1E1C1A]/5 font-mono text-[10px] select-none">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex justify-between items-center">
          
          {/* Logo brand left */}
          <div 
            onClick={() => {
              executeTransition(() => {
                setSelectedProduct(null);
                setActiveCategoryFilter('All');
              });
            }}
            className="flex flex-col cursor-pointer group"
          >
            <span className="font-serif text-lg md:text-xl font-bold tracking-[0.18em] uppercase text-[#1E1C1A] group-hover:text-[#D9A8A0] transition-colors duration-500">
              Atelier Mawar
            </span>
            <span className="text-[7.5px] uppercase tracking-[0.25em] text-neutral-400 font-medium">MODERN MALAYSIAN COUTURE</span>
          </div>

          {/* Centered navigation categories link */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => handleHeaderCategory('Tudung')}
              className="text-[#1E1C1A] hover:text-[#D9A8A0] transition-colors tracking-widest uppercase font-medium"
            >
              Tudung
            </button>
            <button 
              onClick={() => handleHeaderCategory('Baju Kurung')}
              className="text-[#1E1C1A] hover:text-[#D9A8A0] transition-colors tracking-widest uppercase font-medium"
            >
              Baju Kurung
            </button>
            <button 
              onClick={() => handleHeaderCategory('Kebaya')}
              className="text-[#1E1C1A] hover:text-[#D9A8A0] transition-colors tracking-widest uppercase font-medium"
            >
              Kebaya
            </button>
            <button 
              onClick={() => handleHeaderCategory('Sets')}
              className="text-[#1E1C1A] hover:text-[#D9A8A0] transition-colors tracking-widest uppercase font-medium"
            >
              Sets
            </button>
            <button 
              onClick={() => handleHeaderCategory('Raya Collection')}
              className="text-[#1E1C1A] hover:text-[#D9A8A0] transition-colors tracking-widest uppercase font-semibold text-[#D9A8A0]"
            >
              Raya Collection
            </button>
          </nav>

          {/* Interactive actions right */}
          <div className="flex items-center space-x-5">
            
            {/* Find Style Quiz - Outlined pill button */}
            <button
              onClick={() => {
                handleResetQuiz();
                setIsQuizOpen(true);
              }}
              className="hidden sm:inline-flex items-center space-x-2 border border-[#1E1C1A]/20 hover:border-[#1E1C1A] px-4 py-2 rounded-full text-neutral-600 hover:text-[#1E1C1A] transition-all cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-[#D9A8A0]" />
              <span className="text-[9px] tracking-widest font-semibold">STYLE QUIZ</span>
            </button>

            {/* Profile fidelity badge trigger */}
            <button
              onClick={() => setIsAccountOpen(true)}
              className="p-2 text-neutral-600 hover:text-[#1E1C1A] transition-colors relative cursor-pointer"
              title="Aura Fidelity Member"
            >
              <User className="w-4.5 h-4.5" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#D9A8A0] rounded-full" />
            </button>

            {/* Shopping Bag Drawer controller */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2.5 bg-[#1E1C1A] text-white hover:bg-[#D9A8A0] rounded-full transition-all duration-300 flex items-center space-x-2 cursor-pointer shadow-xs relative"
            >
              <ShoppingBag className="w-4 h-4" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-[#D9A8A0] text-[#1E1C1A] font-bold font-mono text-[9px] w-5 h-5 rounded-full flex items-center justify-center border border-[#FAF8F5]">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>

            {/* Mobile hamburger menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-neutral-700 hover:text-[#1E1C1A]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>
      </header>

      {/* MOBILE HEADER DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="fixed inset-x-0 top-0 pt-24 pb-8 bg-[#FAF8F5] shadow-lg border-b border-neutral-200/50 z-20 flex flex-col space-y-4 px-6 font-mono text-[11px]"
          >
            <span className="text-[8px] text-neutral-400 tracking-widest uppercase">Categories</span>
            <div className="grid grid-cols-2 gap-3 pb-4">
              {['Tudung', 'Baju Kurung', 'Kebaya', 'Sets', 'Raya Collection'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleHeaderCategory(cat)}
                  className="py-3 text-left border-b border-neutral-200/50 text-[#1E1C1A] hover:text-[#D9A8A0] tracking-wider"
                >
                  {cat.toUpperCase()} →
                </button>
              ))}
            </div>
            
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleResetQuiz();
                setIsQuizOpen(true);
              }}
              className="py-3 text-center bg-[#1E1C1A] text-white rounded-full tracking-widest"
            >
              TAKE THE STYLE QUIZ
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE ACTIVE SCENARIOS VIEW SLOT */}
      <main className="flex-grow pt-16">
        <AnimatePresence mode="wait">
          {selectedProduct ? (
            <motion.div
              key={`product-${selectedProduct.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <ProductDetailView 
                product={selectedProduct} 
                onBack={() => {
                  executeTransition(() => {
                    setSelectedProduct(null);
                  });
                }}
                onNavigateToContact={() => {
                  executeTransition(() => {
                    setSelectedProduct(null);
                    // scroll to coordinates
                    setTimeout(() => {
                      document.getElementById('brand-footer')?.scrollIntoView({ behavior: 'smooth' });
                    }, 400);
                  });
                }}
                onAddToCart={handleAddToCart}
              />
            </motion.div>
          ) : (
            <motion.div
              key="main-editorial"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <HomeView 
                onProductSelect={handleProductSelect} 
                onOpenQuiz={() => {
                  handleResetQuiz();
                  setIsQuizOpen(true);
                }}
                onAddToCart={handleAddToCart}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* SHOPPING BAG SLIDEOUT DRAWER COVER */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Dark background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* Sliding Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col font-sans border-l border-neutral-100"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-[#FAF8F5]">
                <div className="flex items-center space-x-3">
                  <ShoppingBag className="w-5 h-5 text-[#D9A8A0]" />
                  <span className="font-serif text-xl text-[#1E1C1A] tracking-tight">Shopping Bag</span>
                  <span className="font-mono text-[9px] text-neutral-400">({cart.reduce((s, i) => s + i.quantity, 0)} pieces)</span>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 text-neutral-400 hover:text-[#1E1C1A] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Bag Items */}
              <div className="flex-grow overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center py-20 select-none">
                    <ShoppingBag className="w-12 h-12 text-neutral-200 mx-auto mb-4" />
                    <p className="font-serif text-lg italic text-[#1E1C1A]">Your shopping bag is completely empty.</p>
                    <p className="font-sans text-xs text-neutral-400 font-light mt-1 max-w-xs mx-auto">Explore our premium tudungs, baju kurungs, and kebayas to add pieces.</p>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        const el = document.getElementById('our-pieces');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="mt-6 font-mono text-[10px] tracking-widest uppercase bg-[#1E1C1A] text-white py-3 px-6 rounded-full cursor-pointer"
                    >
                      Browse Catalogue
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex space-x-4 border-b border-neutral-100 pb-6 items-start">
                      <div className="w-20 aspect-[3/4] bg-neutral-100 rounded-[12px] overflow-hidden flex-shrink-0">
                        <img 
                          src={item.product.frontImage} 
                          alt={item.product.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-grow space-y-1">
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif text-base text-[#1E1C1A] tracking-tight">{item.product.name}</h4>
                          <span className="font-mono text-sm font-semibold text-[#1E1C1A]">{item.product.price}</span>
                        </div>
                        <p className="font-sans text-[11px] text-[#D9A8A0] font-medium tracking-wider uppercase">{item.product.category || 'Atelier'}</p>
                        
                        {/* Adjust Qty buttons */}
                        <div className="flex items-center justify-between pt-3">
                          <div className="flex items-center space-x-2 border border-neutral-200 rounded-full px-2 py-0.5 bg-neutral-50">
                            <button 
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="p-1 hover:text-[#D9A8A0] transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono text-xs w-6 text-center text-[#1E1C1A] font-semibold">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="p-1 hover:text-[#D9A8A0] transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => updateQuantity(item.product.id, -item.quantity)}
                            className="text-neutral-400 hover:text-red-500 font-mono text-[9px] uppercase tracking-wider flex items-center space-x-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Cost Calculations & Checkouts block */}
              {cart.length > 0 && (
                <div className="p-6 bg-[#FAF8F5] border-t border-neutral-100 space-y-4">
                  
                  {/* Coupon section widget */}
                  <div className="space-y-1.5 pb-2 border-b border-neutral-200/50">
                    <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block font-bold">Apply loyalty Coupon Code</label>
                    <div className="flex space-x-2">
                      <input 
                        type="text" 
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="e.g. MAWARGRACE10"
                        className="bg-white border border-neutral-200 rounded-md px-3 py-1.5 text-xs font-mono text-[#1E1C1A] uppercase tracking-wider flex-grow focus:outline-none focus:border-[#D9A8A0]"
                      />
                      <button 
                        onClick={handleApplyCoupon}
                        className="bg-[#1E1C1A] text-white font-mono text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-md hover:bg-[#D9A8A0] transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && <p className="text-red-500 font-mono text-[9px]">{couponError}</p>}
                    {appliedCoupon && (
                      <p className="text-green-600 font-mono text-[10px] flex items-center space-x-1 font-semibold">
                        <Check className="w-3 h-3 inline" />
                        <span>Code item {appliedCoupon} applied successfully!</span>
                      </p>
                    )}
                  </div>

                  {/* Pricing summaries in RM */}
                  <div className="space-y-1.5 font-sans text-xs text-neutral-600">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-mono font-medium text-[#1E1C1A]">RM {currentSubtotal.toFixed(2)}</span>
                    </div>

                    {couponDiscount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Coupon Discount (10%)</span>
                        <span className="font-mono font-medium">- RM {calculatedDiscount.toFixed(2)}</span>
                      </div>
                    )}

                    <div className="flex justify-between items-center text-green-600">
                      <span className="flex items-center space-x-1 font-semibold">
                        <Truck className="w-3.5 h-3.5" />
                        <span>Boutique Shipping</span>
                      </span>
                      <span className="font-mono font-bold uppercase tracking-widest text-[9.5px]">FREE SHIPPING</span>
                    </div>

                    <div className="flex justify-between items-baseline pt-2 border-t border-neutral-200/50 text-[#1E1C1A]">
                      <span className="font-serif text-lg font-normal">Total to Pay</span>
                      <span className="font-mono text-lg font-bold">RM {finalTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Primary Checkout Button */}
                  <div className="pt-2">
                    <button
                      onClick={() => setIsCheckoutOpen(true)}
                      className="font-mono text-xs tracking-[0.25em] uppercase w-full bg-[#1E1C1A] text-white hover:bg-[#D9A8A0] py-4 rounded-full transition-all duration-300 text-center cursor-pointer shadow-sm hover:scale-[1.01] font-semibold"
                    >
                      PROCEED TO SECURE CHECKOUT
                    </button>
                    <p className="font-sans text-[9px] text-neutral-400 text-center mt-2 flex items-center justify-center space-x-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D9A8A0]" />
                      <span>Complimentary safe delivery across West & East Malaysia.</span>
                    </p>
                  </div>

                </div>
              )}

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* DYNAMIC SECURE CHECKOUT OVERLAY MODAL */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute inset-0 bg-black"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white w-full max-w-lg rounded-[24px] shadow-2xl overflow-hidden font-sans border border-neutral-100 flex flex-col max-h-[90vh]"
            >
              
              {/* Sticky Modal Header */}
              <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-[#FAF8F5]">
                <div className="flex items-center space-x-2.5">
                  <CreditCard className="w-5 h-5 text-[#D9A8A0]" />
                  <span className="font-serif text-xl text-[#1E1C1A]">Secure Checkout</span>
                </div>
                <button 
                  onClick={() => setIsCheckoutOpen(false)}
                  className="p-1 text-neutral-400 hover:text-[#1E1C1A]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {isOrderPlaced ? (
                /* Success/Processing Screen */
                <div className="p-12 text-center space-y-6 flex-grow overflow-y-auto flex flex-col justify-center items-center">
                  <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center border border-green-200 animate-bounce">
                    <Check className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <p className="font-mono text-[10px] tracking-widest text-[#D9A8A0] uppercase font-bold">Terima Kasih / Success!</p>
                    <h3 className="font-serif text-2xl text-[#1E1C1A]">Your Order is Being Prepared</h3>
                  </div>
                  <p className="font-sans text-xs text-neutral-500 max-w-sm font-light leading-relaxed">
                    We have successfully registered your request. An elegant booking and receipt has been routed to <span className="font-semibold">{checkoutForm.email}</span>. One of our Bukit Damansara tailors will reach out to ensure measurements match beautifully.
                  </p>
                  <div className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider animate-pulse pt-4">
                    Writing Secure Receipt Ledger...
                  </div>
                </div>
              ) : (
                /* Form checkout */
                <form onSubmit={handlePlaceOrder} className="flex-grow overflow-y-auto p-6 space-y-5">
                  <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block font-bold">1. Delivery Destination (Malaysia)</span>
                  
                  {/* Region selector West vs East */}
                  <div className="grid grid-cols-2 gap-3 pb-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutForm({...checkoutForm, region: 'West'})}
                      className={`py-3 text-[10px] font-mono tracking-widest rounded-xl border text-center transition-all cursor-pointer ${
                        checkoutForm.region === 'West' 
                          ? 'bg-[#1E1C1A] text-white border-[#1E1C1A] font-bold' 
                          : 'border-neutral-200 text-neutral-500 bg-neutral-50'
                      }`}
                    >
                      WEST MALAYSIA (Semenanjung)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCheckoutForm({...checkoutForm, region: 'East'})}
                      className={`py-3 text-[10px] font-mono tracking-widest rounded-xl border text-center transition-all cursor-pointer ${
                        checkoutForm.region === 'East' 
                          ? 'bg-[#1E1C1A] text-white border-[#1E1C1A] font-bold' 
                          : 'border-neutral-200 text-neutral-500 bg-neutral-50'
                      }`}
                    >
                      EAST MALAYSIA (Sabah/Sarawak)
                    </button>
                  </div>

                  {/* Input Fields */}
                  <div className="space-y-4">
                    <div>
                      <label className="font-mono text-[9px] text-[#1E1C1A] tracking-wider block mb-1">FULL NAME *</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutForm.fullName}
                        onChange={(e) => setCheckoutForm({...checkoutForm, fullName: e.target.value})}
                        placeholder="e.g. Siti Nurhaliza"
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-xs text-[#1E1C1A] focus:outline-none focus:border-[#D9A8A0] focus:bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-mono text-[9px] text-[#1E1C1A] tracking-wider block mb-1">EMAIL ADDRESS *</label>
                        <input 
                          type="email" 
                          required
                          value={checkoutForm.email}
                          onChange={(e) => setCheckoutForm({...checkoutForm, email: e.target.value})}
                          placeholder="madrykzr@gmail.com"
                          className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-xs text-[#1E1C1A] focus:outline-none focus:border-[#D9A8A0]"
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[9px] text-[#1E1C1A] tracking-wider block mb-1">PHONE NUMBER (WHATSAPP) *</label>
                        <input 
                          type="tel" 
                          required
                          value={checkoutForm.phone}
                          onChange={(e) => setCheckoutForm({...checkoutForm, phone: e.target.value})}
                          placeholder="e.g. +60 12-345 6789"
                          className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-xs text-[#1E1C1A] focus:outline-none focus:border-[#D9A8A0]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-mono text-[9px] text-[#1E1C1A] tracking-wider block mb-1">DELIVERY ADDRESS *</label>
                      <textarea 
                        required
                        rows={2}
                        value={checkoutForm.address}
                        onChange={(e) => setCheckoutForm({...checkoutForm, address: e.target.value})}
                        placeholder="No. 12, Lorong Mawar, Bukit Damansara..."
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-xs text-[#1E1C1A] focus:outline-none focus:border-[#D9A8A0]"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="font-mono text-[9px] text-[#1E1C1A] tracking-wider block mb-1">POSTCODE *</label>
                        <input 
                          type="text" 
                          required
                          value={checkoutForm.postcode}
                          onChange={(e) => setCheckoutForm({...checkoutForm, postcode: e.target.value})}
                          placeholder="50490"
                          className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-xs text-[#1E1C1A] focus:outline-none focus:border-[#D9A8A0]"
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[9px] text-[#1E1C1A] tracking-wider block mb-1">CITY *</label>
                        <input 
                          type="text" 
                          required
                          value={checkoutForm.city}
                          onChange={(e) => setCheckoutForm({...checkoutForm, city: e.target.value})}
                          placeholder="Kuala Lumpur"
                          className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-xs text-[#1E1C1A] focus:outline-none focus:border-[#D9A8A0]"
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[9px] text-[#1E1C1A] tracking-wider block mb-1">STATE *</label>
                        <select 
                          value={checkoutForm.state}
                          onChange={(e) => setCheckoutForm({...checkoutForm, state: e.target.value})}
                          className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-xs text-[#1E1C1A] focus:outline-none focus:border-[#D9A8A0] h-[42px]"
                        >
                          {['Selangor', 'Kuala Lumpur', 'Johor', 'Penang', 'Perak', 'Kedah', 'Sabah', 'Sarawak', 'Kelantan', 'Terengganu', 'Pahang', 'Melaka', 'Negeri Sembilan', 'Perlis'].map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Summary cost & coupon applied summary inside modal */}
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-neutral-200/50 flex justify-between items-center text-xs">
                    <div className="space-y-1">
                      <p className="font-sans font-medium text-neutral-500">
                        {cart.reduce((s, i) => s + i.quantity, 0)} items to ship with <span className="font-mono font-semibold uppercase">{checkoutForm.region === 'West' ? 'Semenanjung' : 'Sabah/Sarawak'} carrier</span>
                      </p>
                      {appliedCoupon && <p className="font-mono text-[9.5px] text-green-600">✓ Coupon Discount applied (-10%)</p>}
                    </div>
                    <div className="text-right font-mono text-base font-bold text-[#1E1C1A]">
                      RM {finalTotal.toFixed(2)}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 pb-2">
                    <button
                      type="submit"
                      className="font-mono text-xs tracking-[0.25em] uppercase w-full bg-[#1E1C1A] text-white hover:bg-[#D9A8A0] py-4 rounded-xl transition-all duration-300 text-center cursor-pointer shadow-sm hover:scale-[1.01]"
                    >
                      PLACE SECURE RM {finalTotal.toFixed(2)} ORDER
                    </button>
                    <p className="font-sans text-[8.5px] text-neutral-400 text-center mt-2">
                      Secure banking and cash-on-delivery appointments are processed under encryption.
                    </p>
                  </div>

                </form>
              )}

            </motion.div>

          </div>
        )}
      </AnimatePresence>

      {/* MULTI-STEP STYLE QUIZ INTERACTIVE DIALOG MODAL */}
      <AnimatePresence>
        {isQuizOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQuizOpen(false)}
              className="absolute inset-0 bg-black"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white w-full max-w-lg rounded-[24px] shadow-2xl p-6 font-sans border border-neutral-100 flex flex-col justify-between"
            >
              
              {/* Close Button */}
              <button 
                onClick={() => setIsQuizOpen(false)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-[#1E1C1A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Progress Bar Header */}
              <div className="pt-2 pb-6 flex items-center justify-between select-none border-b border-neutral-100 mb-6">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-[#D9A8A0]" />
                  <span className="font-serif text-lg text-[#1E1C1A] font-semibold">Atelier Style Quiz</span>
                </div>
                <span className="font-mono text-[10px] text-neutral-400 font-semibold tracking-wider">
                  STEP {quizStep} OF 4
                </span>
              </div>

              {/* Steps Body */}
              <div className="min-h-[220px] flex flex-col justify-center">
                {quizStep === 1 && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-xl text-[#1E1C1A] font-normal tracking-tight">1. Which silhouette speaks to you most?</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { val: 'Tudung', label: 'Lightweight & fluid drapery (Tudung / Shawls)' },
                        { val: 'Baju Kurung', label: 'Traditional & comfortable modern loose (Baju Kurung)' },
                        { val: 'Structured & Intricate (Kebaya)', label: 'Tailored & intricate embroidery outline (Kebaya)' }
                      ].map((ans) => (
                        <button
                          key={ans.val}
                          type="button"
                          onClick={() => handleQuizAnswer(1, ans.val)}
                          className="w-full text-left p-3.5 rounded-xl border border-neutral-200/60 hover:border-[#D9A8A0] hover:bg-[#FAF8F5] transition-all text-xs font-sans text-neutral-600 hover:text-[#1E1C1A] font-medium cursor-pointer"
                        >
                          {ans.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 2 && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-xl text-[#1E1C1A] font-normal tracking-tight">2. What fabric feel do you prefer?</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { val: 'Matte Chiffon Silk', label: 'Featherlight & sheer (Matte Chiffon / Organza)' },
                        { val: 'Linen Cotton', label: 'Breathable, earthy & summer-friendly (Linen-Cotton)' },
                        { val: 'Matte Satin Pleated', label: 'Permanent micropress satin fold requiring no ironing' }
                      ].map((ans) => (
                        <button
                          key={ans.val}
                          type="button"
                          onClick={() => handleQuizAnswer(2, ans.val)}
                          className="w-full text-left p-3.5 rounded-xl border border-neutral-200/60 hover:border-[#D9A8A0] hover:bg-[#FAF8F5] transition-all text-xs font-sans text-neutral-600 hover:text-[#1E1C1A] font-medium cursor-pointer"
                        >
                          {ans.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 3 && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-xl text-[#1E1C1A] font-normal tracking-tight">3. What is your primary styling occasion?</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { val: 'Daily comfortable modesty', label: 'Daily effortless comfort & elegance' },
                        { val: 'Festive celebrations (Raya)', label: 'Festive celebrations, Raya & matching Set Sedondon' },
                        { val: 'Formal events & weddings', label: 'Formal functions, weddings & heritage presentations' }
                      ].map((ans) => (
                        <button
                          key={ans.val}
                          type="button"
                          onClick={() => handleQuizAnswer(3, ans.val)}
                          className="w-full text-left p-3.5 rounded-xl border border-neutral-200/60 hover:border-[#D9A8A0] hover:bg-[#FAF8F5] transition-all text-xs font-sans text-neutral-600 hover:text-[#1E1C1A] font-medium cursor-pointer"
                        >
                          {ans.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 4 && quizResultProduct && (
                  <div className="space-y-4 text-center">
                    <span className="font-mono text-[9px] tracking-widest text-[#D9A8A0] block uppercase font-bold">WE HAVE A MATCH!</span>
                    <h3 className="font-serif text-2xl text-[#1E1C1A] leading-tight">Your Personalized Design Profile</h3>
                    
                    {/* Recommended Product Box */}
                    <div className="bg-[#FAF8F5] border border-[#D9A8A0]/20 p-4 rounded-[20px] flex items-center space-x-4 text-left max-w-sm mx-auto">
                      <div className="w-16 aspect-[3/4] rounded-lg overflow-hidden flex-shrink-0">
                        <img 
                          src={quizResultProduct.frontImage} 
                          alt={quizResultProduct.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="space-y-1">
                        <p className="font-serif text-base text-[#1E1C1A] font-normal">{quizResultProduct.name}</p>
                        <p className="font-mono text-xs font-semibold text-[#D9A8A0]">{quizResultProduct.price}</p>
                        <p className="font-sans text-[10px] text-neutral-400 line-clamp-2">{quizResultProduct.description}</p>
                      </div>
                    </div>

                    {/* Loyalty Coupon Offer Panel */}
                    <div className="p-4 bg-orange-50/50 rounded-xl border border-orange-200/30 max-w-md mx-auto">
                      <p className="font-sans text-xs text-orange-800 font-medium flex items-center justify-center space-x-1">
                        <Gift className="w-4 h-4 text-[#D9A8A0]" />
                        <span>Style Match Reward: 10% Loyalty Discount</span>
                      </p>
                      <div className="mt-2.5 flex items-center justify-center space-x-2">
                        <span className="font-mono text-sm tracking-widest bg-white border border-neutral-200 px-4 py-1.5 rounded-md font-bold select-all text-[#1E1C1A]">
                          MAWARGRACE10
                        </span>
                        <button
                          onClick={() => {
                            setCouponInput('MAWARGRACE10');
                            handleApplyCoupon();
                            triggerToast('MAWARGRACE10 copied & applied!');
                          }}
                          className="font-mono text-[9px] tracking-widest uppercase bg-[#1E1C1A] hover:bg-[#D9A8A0] text-white px-3 py-2 rounded-md transition-colors cursor-pointer"
                        >
                          APPLY OFFER
                        </button>
                      </div>
                    </div>

                    {/* Drawer quiz buttons */}
                    <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                      <button
                        onClick={() => {
                          setIsQuizOpen(false);
                          setSelectedProduct(quizResultProduct);
                        }}
                        className="font-mono text-xs tracking-widest uppercase bg-[#1E1C1A] text-white hover:bg-[#D9A8A0] py-3.5 px-6 rounded-full transition-colors cursor-pointer"
                      >
                        VIEW MATCH DETAILS
                      </button>
                      <button
                        onClick={handleResetQuiz}
                        className="font-mono text-[9.5px] tracking-widest uppercase bg-transparent text-[#1E1C1A] py-3.5 px-4"
                      >
                        RESTART
                      </button>
                    </div>

                  </div>
                )}
              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

      {/* MEMBER LOYALTY PROFILE MODAL */}
      <AnimatePresence>
        {isAccountOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAccountOpen(false)}
              className="absolute inset-0 bg-black"
            />

            {/* Loyalty Card Frame */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-gradient-to-br from-[#1E1C1A] to-[#2D2A27] text-white w-full max-w-sm rounded-[24px] shadow-2xl p-6 font-sans border border-white/5 overflow-hidden select-none"
            >
              
              {/* Background Rose Overlay */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#D9A8A0]/10 rounded-full blur-3xl pointer-events-none" />

              {/* Close Button */}
              <button 
                onClick={() => setIsAccountOpen(false)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6 pt-4">
                
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="font-serif text-[22px] tracking-widest uppercase text-white font-bold">AURA CLUB</p>
                    <p className="font-mono text-[80%] text-[#D9A8A0] uppercase tracking-widest font-semibold">Fidelity membership card</p>
                  </div>
                </div>

                {/* Card Chips */}
                <div className="bg-[#D9A8A0]/10 p-4 border border-[#D9A8A0]/20 rounded-xl space-y-2">
                  <span className="font-mono text-[80%] text-neutral-400 uppercase tracking-wider block">MEMBER ID</span>
                  <p className="font-mono text-xs font-semibold tracking-widest text-[#D9A8A0]">M06-madrykzr@gmail.com</p>
                  <div className="pt-2 flex justify-between items-baseline text-xs text-white">
                    <span>Rank: <strong className="font-serif italic text-base font-semibold text-[#D9A8A0]">Elite Rose</strong></span>
                    <span className="font-mono text-[80%] text-[#D9A8A0]">Active Status</span>
                  </div>
                </div>

                {/* Loyalty benefits checklist */}
                <div className="space-y-2 text-xs text-neutral-300 font-light">
                  <p className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-[#D9A8A0] flex-shrink-0" />
                    <span>Free bespoke fit appointments globally</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-[#D9A8A0] flex-shrink-0" />
                    <span>Early preorder acces during Koleksi Raya drops</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-[#D9A8A0] flex-shrink-0" />
                    <span>Free shipping across West & East Malaysia automatically</span>
                  </p>
                </div>

                {/* Actions row */}
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => {
                      setIsAccountOpen(false);
                      triggerToast('Welcome back, your Aura status is fully verified!');
                    }}
                    className="font-mono text-[9px] tracking-widest uppercase bg-white text-[#1E1C1A] px-5 py-2.5 rounded-full hover:bg-[#D9A8A0] hover:text-white transition-all cursor-pointer font-bold"
                  >
                    Verify Status
                  </button>
                </div>

              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

      {/* DYNAMIC HIGH-FASHION EDITORIAL FOOTER */}
      <footer id="brand-footer" className="bg-[#1E1C1A] text-[#FAF8F5]/80 py-16 px-6 md:px-12 select-none">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-neutral-400 font-mono text-[9px] tracking-widest">
          
          <div className="md:col-span-4 space-y-4">
            <h5 className="font-serif text-lg tracking-[0.18em] text-white font-bold uppercase">
              Atelier Mawar
            </h5>
            <p className="font-sans text-[11px] font-light leading-relaxed tracking-normal text-neutral-400 max-w-xs uppercase">
              Timeless modest couture. Crafted slowly in fine raw silk, French linen, and highlands dew. 
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 flex flex-col uppercase">
            <span className="text-white font-semibold mb-1">Segments</span>
            <button onClick={() => handleHeaderCategory('Tudung')} className="hover:text-[#D9A8A0] transition-colors text-left focus:outline-none">Tudung</button>
            <button onClick={() => handleHeaderCategory('Baju Kurung')} className="hover:text-[#D9A8A0] transition-colors text-left focus:outline-none">Baju Kurung</button>
            <button onClick={() => handleHeaderCategory('Kebaya')} className="hover:text-[#D9A8A0] transition-colors text-left focus:outline-none">Kebaya Set</button>
            <button onClick={() => handleHeaderCategory('Raya Collection')} className="hover:text-[#D9A8A0] transition-colors text-left focus:outline-none">Raya Collection</button>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <span className="text-white font-semibold uppercase block mb-1">BUKIT DAMANSARA</span>
            <p className="font-sans normal-case text-[11.5px] leading-relaxed tracking-normal text-neutral-400 select-text">
              By Private Appointment only.<br />
              Kuala Lumpur, Malaysia.
            </p>
            <p className="font-sans text-[11.5px] tracking-normal text-neutral-400">
              © {new Date().getFullYear()} ATELIER MAWAR.
            </p>
          </div>

          <div className="md:col-span-2 flex md:justify-end items-end h-full pt-6 md:pt-0">
            <a
              href="https://bluebutterstudio.my"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-[#D9A8A0] transition-colors font-semibold"
            >
              DEMO — bluebutterstudio.my
            </a>
          </div>

        </div>
      </footer>

    </div>
  );
}
