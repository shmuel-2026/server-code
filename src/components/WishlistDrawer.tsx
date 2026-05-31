/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Heart, ShoppingCart, Trash2, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onMoveToCart: (product: Product, size: string, color: string) => void;
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  items,
  onRemoveFromWishlist,
  onMoveToCart,
}: WishlistDrawerProps) {
  if (!isOpen) return null;

  const handleMoveToCart = (product: Product) => {
    // Choose first available size and color
    const defaultSize = product.sizes[0] || 'One Size';
    const defaultColor = product.colors[0] || '';
    onMoveToCart(product, defaultSize, defaultColor);
    onRemoveFromWishlist(product);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans" dir="rtl" id="wishlist-drawer-overlay">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div className="absolute inset-y-0 left-0 max-w-full flex" id="wishlist-drawer-container">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-screen max-w-md bg-stone-50 shadow-2xl flex flex-col h-full border-r border-stone-200"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-stone-200 bg-white flex items-center justify-between" id="wishlist-drawer-header">
            <div className="flex items-center gap-2" id="wishlist-drawer-title-box">
              <Heart className="w-5 h-5 text-red-500 fill-red-500" />
              <h2 className="text-lg font-medium text-stone-950">המועדפים שלי</h2>
              <span className="bg-stone-100 text-stone-700 text-xs px-2.5 py-0.5 rounded-full font-medium font-sans">
                {items.length}
              </span>
            </div>
            <button
              id="btn-close-wishlist"
              onClick={onClose}
              className="p-1 px-2.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items list */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4" id="wishlist-drawer-items-list">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center text-stone-500 py-12" id="wishlist-empty-state">
                <Heart className="w-12 h-12 text-stone-300 stroke-1 mb-3" />
                <p className="text-stone-800 font-medium mb-1">רשימת המועדפים ריקה</p>
                <p className="text-xs text-stone-400 max-w-xs mx-auto">לחצו על סימון הלב במוצרים שאהבתם כדי לשמור אותם כאן לפעם הבאה.</p>
                <button
                  id="btn-wishlist-continue-shopping"
                  onClick={onClose}
                  className="mt-6 text-xs text-amber-900 font-medium hover:underline flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  המשך לשוטט בחנות
                </button>
              </div>
            ) : (
              items.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-4 p-3 bg-white border border-stone-200 rounded-xl hover:shadow-xs transition-all relative"
                  id={`wishlist-item-${product.id}`}
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-20 shrink-0 bg-stone-100 rounded-lg overflow-hidden border border-stone-100" id={`wishlist-item-img-box-${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Body details info */}
                  <div className="flex-1 flex flex-col text-right justify-between" id={`wishlist-item-details-${product.id}`}>
                    <div id={`wishlist-item-header-row-${product.id}`}>
                      <div className="flex justify-between items-start" id={`wishlist-item-title-block-${product.id}`}>
                        <h4 className="text-stone-900 font-medium text-sm line-clamp-1 truncate w-44">{product.name}</h4>
                        <button
                          id={`btn-remove-wishlist-item-${product.id}`}
                          onClick={() => onRemoveFromWishlist(product)}
                          className="text-stone-400 hover:text-red-500 p-1 rounded-md transition-colors"
                          title="הסר מהמועדפים"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-[10px] text-stone-400 uppercase mt-0.5 block">{product.category}</span>
                    </div>

                    <div className="flex items-center justify-between mt-2" id={`wishlist-item-footer-row-${product.id}`}>
                      <span className="text-stone-900 font-semibold text-sm font-sans" id={`wishlist-item-price-${product.id}`}>
                        ₪{product.price.toLocaleString()}
                      </span>

                      {product.inStock ? (
                        <button
                          id={`btn-move-wishlist-to-cart-${product.id}`}
                          onClick={() => handleMoveToCart(product)}
                          className="flex items-center gap-1 bg-stone-955 bg-stone-900 hover:bg-stone-800 text-white text-[11px] px-3 py-1.5 rounded-lg transition-all font-sans"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>העבר לסל</span>
                        </button>
                      ) : (
                        <span className="text-stone-400 text-xs font-light" id={`wishlist-item-sold-out-${product.id}`}>אזל מהמלאי</span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
