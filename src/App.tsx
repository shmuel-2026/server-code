/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import CheckoutModal from './components/CheckoutModal';
import OwnerDashboard from './components/OwnerDashboard';
import { INITIAL_PRODUCTS } from './data';
import { Product, CartItem, Order, Review } from './types';
import { Sparkles, ArrowRight, Heart, Store, Layers, Users, Star, ArrowUpRight } from 'lucide-react';

export default function App() {
  // Database States with localStorage persistence hydration + Server APISync fallbacks
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('sd_boutique_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('sd_boutique_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('sd_boutique_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem('sd_boutique_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Navigation and Search State
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // View states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOwnerMode, setIsOwnerMode] = useState(false);

  // Initial mount: load data starting state from Express API
  useEffect(() => {
    fetch('/api/products')
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('API products fetch failed');
      })
      .then((data) => setProducts(data))
      .catch((err) => console.log('Notice: Switched to localStorage products cache fallback.', err));

    fetch('/api/orders')
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('API orders fetch failed');
      })
      .then((data) => setOrders(data))
      .catch((err) => console.log('Notice: Switched to localStorage orders cache fallback.', err));
  }, []);

  // Synchronizers Sync state to localStorage on modification
  useEffect(() => {
    localStorage.setItem('sd_boutique_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('sd_boutique_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('sd_boutique_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('sd_boutique_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Derived Category Lists
  const categories: string[] = Array.from(new Set(products.map((p) => p.category))) as string[];

  // Cart operations managers
  const handleAddToCart = (product: Product, size: string, color: string) => {
    const itemKey = `${product.id}_${size}_${color}`;
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.id === itemKey);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx].quantity += 1;
        return copy;
      } else {
        return [...prev, { id: itemKey, product, quantity: 1, selectedSize: size, selectedColor: color }];
      }
    });
  };

  const handleUpdateCartQuantity = (itemKey: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === itemKey) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty <= 0 ? 1 : nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const handleRemoveFromCart = (itemKey: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemKey));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist actions managers
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const handleReviewSubmission = (productId: string, newReview: Review) => {
    setProducts((prev) => {
      return prev.map((p) => {
        if (p.id === productId) {
          const updatedReviews = [newReview, ...p.reviews];
          const avgRating = Number(
            (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
          );
          return {
            ...p,
            reviews: updatedReviews,
            rating: avgRating,
          };
        }
        return p;
      });
    });

    // Also update selected product review cache to update view live
    setSelectedProduct((prev) => {
      if (prev && prev.id === productId) {
        const updatedReviews = [newReview, ...prev.reviews];
        const avgRating = Number(
          (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
        );
        return {
          ...prev,
          reviews: updatedReviews,
          rating: avgRating,
        };
      }
      return prev;
    });

    // Send to Back-End server API
    fetch(`/api/products/${productId}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newReview),
    }).catch((err) => console.error('Error posting review to backend API:', err));
  };

  // Checkout flows action
  const handleOrderPlace = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);

    // Send to Back-End server API
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newOrder),
    }).catch((err) => console.error('Error saving order through backend API:', err));
  };

  // Owner Catalog dashboard operations
  const handleAddProduct = (newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);

    // Send to Back-End server API
    fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProd),
    }).catch((err) => console.error('Error saving new product via backend API:', err));
  };

  const handleUpdateProduct = (updatedProd: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProd.id ? updatedProd : p)));

    // Send to Back-End server API
    fetch(`/api/products/${updatedProd.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedProd),
    }).catch((err) => console.error('Error updating product over backend API:', err));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));

    // Send to Back-End server API
    fetch(`/api/products/${id}`, {
      method: 'DELETE',
    }).catch((err) => console.error('Error deleting product from backend API:', err));
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) => {
      return prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord));
    });

    // Send to Back-End server API
    fetch(`/api/orders/${orderId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    }).catch((err) => console.error('Error updating status via backend API:', err));
  };

  const handleResetCatalogue = () => {
    if (confirm('האם לשחזר את הקטלוג המקורי? כל המוצרים שהוספת וההזמנות שרשמת יימחקו.')) {
      setProducts(INITIAL_PRODUCTS);
      setOrders([]);
      setCart([]);
      setWishlist([]);
      localStorage.removeItem('sd_boutique_products');
      localStorage.removeItem('sd_boutique_orders');
      localStorage.removeItem('sd_boutique_cart');
      localStorage.removeItem('sd_boutique_wishlist');

      // Send to Back-End server API
      fetch('/api/reset', {
        method: 'POST',
      }).catch((err) => console.error('Error calling reset API:', err));
    }
  };

  // Filter products selectively based on filters
  const filteredProducts = products.filter((prod) => {
    const matchesCategory = activeCategory === 'all' || prod.category === activeCategory;
    const matchesSearch =
      prod.name.includes(searchQuery) ||
      prod.description.includes(searchQuery) ||
      prod.category.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  const isProductInWishlist = (p: Product) => wishlist.some((item) => item.id === p.id);

  return (
    <div className="bg-stone-50 min-h-screen text-stone-900 selection:bg-stone-900 selection:text-white" id="app-root">
      
      {/* Premium Multi-Mode Navigation header */}
      <Header
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        wishlistCount={wishlist.length}
        onWishlistClick={() => setIsWishlistOpen(true)}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isOwnerMode={isOwnerMode}
        onToggleOwnerMode={() => setIsOwnerMode(!isOwnerMode)}
        categories={categories}
      />

      {/* Conditionally Render Consumer View or Owner Workspace Dashboard view */}
      {isOwnerMode ? (
        <OwnerDashboard
          products={products}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
          orders={orders}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onResetCatalogue={handleResetCatalogue}
        />
      ) : (
        /* CONSUMER SHOP VIEWS */
        <main className="pb-24 text-right" id="shop-view">
          
          {/* Dynamic Hero Fashion presentation section */}
          {activeCategory === 'all' && !searchQuery && (
            <div className="relative overflow-hidden bg-stone-900 text-stone-100" id="hero-banner">
              {/* Subtle design particles accent */}
              <div className="absolute inset-x-0 bottom-0 top-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 md:py-32 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10" id="hero-layout">
                {/* Text Block content */}
                <div className="md:w-1/2 space-y-6 max-w-lg md:text-right text-center" dir="rtl" id="hero-text-area">
                  <div className="inline-flex items-center gap-2 bg-stone-800 border border-stone-700 rounded-full px-3.5 py-1 text-xs text-amber-300 font-sans tracking-wide">
                    <Sparkles className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                    <span>קולקציית קיץ 2026 ✦ בלעדי ב-STUDIO</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extralight tracking-tight leading-none text-white font-sans">
                    ליצור אופנה <strong className="font-bold text-amber-400 block mt-2">במגע של יד חופשית</strong>
                  </h1>

                  <p className="text-sm text-stone-300 leading-relaxed font-light">
                    סטודיו בוטיק מביא אליכם פריטים שנאצרו בקפידה תוך התמקדות בבדי פשתן איכותיים, גזרות מחויטות ואביזרים פיסוליים בעבודת יד. לוגו המעגל החופשי שלנו מסמל את החופש מעבר לקווים הישרים.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 md:justify-start justify-center pt-2" id="hero-cta-group">
                    <a
                      href="#catalogue-section"
                      className="bg-amber-800 hover:bg-amber-900 text-stone-50 text-xs px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <span>לכל קולקציות הבוטיק</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Aesthetic Collage Display */}
                <div className="md:w-1/2 flex justify-center relative select-none" id="hero-collage">
                  <div className="absolute inset-0 bg-amber-500/10 rounded-full scale-110 blur-3xl" />
                  <div className="relative w-80 h-96 rounded-2xl overflow-hidden border border-stone-800/60 shadow-2xl skew-y-1 hover:skew-y-0 transition-transform duration-500">
                    <img
                      src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=630&q=80"
                      alt="אופנת סטודיו חופשית"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover filter brightness-95"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Core Catalogue Section */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16" id="catalogue-section" dir="rtl">
            {/* Header titles filtering status panel */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-stone-200 pb-5 mb-8 gap-4" id="catalogue-header">
              <div id="catalogue-titles">
                <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight flex items-center gap-2">
                  <span>קטלוג פריטים נבחרים</span>
                  {activeCategory !== 'all' && (
                    <span className="text-xs bg-stone-150 text-stone-600 px-3 py-1 rounded-full border border-stone-250">
                      {activeCategory}
                    </span>
                  )}
                </h2>
                <p className="text-xs text-stone-400 mt-1 select-none">דגמים סלקטיביים בהתאם למלאים המתחדשים של הסטודיו.</p>
              </div>

              {/* Filtering results counters */}
              <span className="text-xs text-stone-500 font-sans font-medium" id="catalogue-counter">
                מציג <strong>{filteredProducts.length}</strong> פריטים בקטגוריה
              </span>
            </div>

            {/* Zero results empty display state */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 px-4 bg-white rounded-3xl border border-stone-200 shadow-xs max-w-lg mx-auto" id="catalogue-empty-state">
                <Layers className="w-12 h-12 text-stone-300 stroke-1 mx-auto mb-3" />
                <h3 className="text-base font-semibold text-stone-870">לא נמצאו פריטים תואמים</h3>
                <p className="text-xs text-stone-400 mt-1">נסו לחפש ביטוי אחר או לשנות את קטגוריית הבוטיק שבחרתם.</p>
                <button
                  id="btn-category-clear"
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-6 text-xs text-amber-900 font-bold hover:underline"
                >
                  בטל סינונים והצג הכל
                </button>
              </div>
            ) : (
              /* Product showcase Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8" id="catalogue-grid-products">
                {filteredProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onQuickView={setSelectedProduct}
                    onAddToCart={handleAddToCart}
                    isWishlisted={isProductInWishlist(prod)}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Luxury core trust features ribbon strip */}
          <div className="w-full bg-stone-100/60 border-t border-b border-stone-200 mt-24 py-12 select-none" id="trust-ribbon" dir="rtl">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-center" id="trust-items">
              <div className="space-y-2 flex flex-col items-center" id="trust-item-1">
                <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center border border-stone-200 mb-1">
                  <span className="text-sm font-bold text-stone-800">✦</span>
                </div>
                <h4 className="font-semibold text-xs text-stone-900">אופנה בעבודת יד</h4>
                <p className="text-[11px] text-stone-400 max-w-xs leading-normal">ייצור מקומי התומך בסדנאות אמנות קטנות.</p>
              </div>

              <div className="space-y-2 flex flex-col items-center" id="trust-item-2">
                <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center border border-stone-200 mb-1">
                  <span className="text-sm font-bold text-stone-800">✉</span>
                </div>
                <h4 className="font-semibold text-xs text-stone-900">איסוף ומדידה בסטודיו</h4>
                <p className="text-[11px] text-stone-400 max-w-xs leading-normal">בתיאום אישי וליווי עיצוב מותאם אישית.</p>
              </div>

              <div className="space-y-2 flex flex-col items-center" id="trust-item-3">
                <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center border border-stone-200 mb-1">
                  <span className="text-sm font-bold text-stone-800">₪</span>
                </div>
                <h4 className="font-semibold text-xs text-stone-900">פריסת תשלומים נוחה</h4>
                <p className="text-[11px] text-stone-400 max-w-xs leading-normal">עד 10 תשלומים ללא ריבית בכרטיס אשראי.</p>
              </div>

              <div className="space-y-2 flex flex-col items-center" id="trust-item-4">
                <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center border border-stone-200 mb-1">
                  <span className="text-sm font-bold text-stone-800">✔</span>
                </div>
                <h4 className="font-semibold text-xs text-stone-900">החזרות פשוטות</h4>
                <p className="text-[11px] text-stone-400 max-w-xs leading-normal">שליח עד הבית לאיסוף ההחזרה במידת הצורך.</p>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* FOOTER BAR BRAND SECTION */}
      <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-800 text-right font-sans" dir="rtl" id="store-global-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12" id="footer-grid">
          
          {/* Col 1: Brand details info */}
          <div className="space-y-4" id="footer-brand-coll">
            <div className="flex items-center gap-1" id="footer-company-info">
              <span className="text-lg font-bold tracking-tight text-amber-500">STUDIO</span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed max-w-xs">
              בית אופנה לעיצוב יומיומי וגרפיקה אורגנית. כאן אנחנו רושמים את הסיפורים בבדים דקיקים ואמביאנט ביתי. הקולקציות שלנו חופשיות מחוקי המרובעים.
            </p>
          </div>

          {/* Col 2: Useful static menus links */}
          <div className="space-y-3" id="footer-useful-links">
            <h4 className="text-stone-100 font-semibold text-xs uppercase tracking-wider">שירות ומפת אופנה:</h4>
            <div className="grid grid-cols-2 gap-2 text-xs" id="footer-links-grid">
              <a href="#" className="hover:text-amber-500 transition-colors">משלוחים והחזרות</a>
              <a href="#" className="hover:text-amber-500 transition-colors">שאלות נפוצות</a>
              <a href="#" className="hover:text-amber-500 transition-colors">תקנון הסטודיו</a>
              <a href="#" className="hover:text-amber-500 transition-colors">צרפו את המעוצב שלכם</a>
            </div>
          </div>

          {/* Col 3: Contact coordinates */}
          <div className="space-y-3" id="footer-contact-coll">
            <h4 className="text-stone-100 font-semibold text-xs uppercase tracking-wider">סטודיו קשר פיזי:</h4>
            <p className="text-xs leading-normal">
              רחוב שבזי 26, נווה צדק, תל אביב יפו<br />
              טלפון: 03-9008800<br />
              אימייל: info@sd-studio-botique.co.il
            </p>
          </div>
        </div>

        {/* Copyright ribbon */}
        <div className="max-w-7xl mx-auto px-4 mt-12 border-t border-stone-800/80 pt-6 text-center text-[11px] text-stone-500 flex flex-col sm:flex-row justify-between items-center gap-4 select-none" id="footer-bottom">
          <span>כל הזכויות שמורות © {new Date().getFullYear()} סטודיו בוטיק בע״מ.</span>
          <span className="font-sans text-[10px]">Made with handcrafted scribble lines.</span>
        </div>
      </footer>

      {/* DRAWERS & MODALS SLIDE-OVERS PORTALS */}
      
      {/* 1. Shopping Cart Side Drawer panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* 2. Customer Wishlist Side Drawer panel */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlist}
        onRemoveFromWishlist={handleToggleWishlist}
        onMoveToCart={(prod, sz, col) => {
          handleAddToCart(prod, sz, col);
          setIsCartOpen(true);
        }}
      />

      {/* 3. Detailed Product Specs QuickView Modal popup */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          isWishlisted={isProductInWishlist(selectedProduct)}
          onToggleWishlist={handleToggleWishlist}
          onAddReview={handleReviewSubmission}
        />
      )}

      {/* 4. Luxurious Checkout Payment flow Modal wizard popup */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        onOrderPlace={handleOrderPlace}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
