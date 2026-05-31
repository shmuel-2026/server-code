/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 299;
  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 35;
  const total = subtotal + shippingCost;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans" dir="rtl" id="cart-drawer-overlay">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div className="absolute inset-y-0 left-0 max-w-full flex" id="cart-drawer-container">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-screen max-w-md bg-stone-50 shadow-2xl flex flex-col h-full border-r border-stone-200"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-stone-200 bg-white flex items-center justify-between" id="cart-drawer-header">
            <div className="flex items-center gap-2" id="cart-drawer-title-box">
              <ShoppingBag className="w-5.5 h-5.5 text-amber-900" />
              <h2 className="text-lg font-medium text-stone-950">סל הקניות שלך</h2>
              <span className="bg-stone-100 text-stone-700 text-xs px-2.5 py-0.5 rounded-full font-medium font-sans">
                {items.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </div>
            <button
              id="btn-close-cart"
              onClick={onClose}
              className="p-1 px-2.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4" id="cart-drawer-items-list">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center text-stone-500 py-12" id="cart-empty-state">
                <ShoppingBag className="w-12 h-12 text-stone-300 stroke-1 mb-3" />
                <p className="text-stone-800 font-medium mb-1">סל הקניות ריק</p>
                <p className="text-xs text-stone-400 max-w-xs mx-auto">מלאו אותו במיטב קולקציית הבדים הדקיקים, האביזרים ופריטי הבוטיק שלנו.</p>
                <button
                  id="btn-cart-continue-shopping"
                  onClick={onClose}
                  className="mt-6 text-xs text-amber-900 font-medium hover:underline flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  המשך בקניות
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 bg-white border border-stone-200 rounded-xl hover:shadow-xs transition-shadow"
                  id={`cart-item-${item.id}`}
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-20 shrink-0 bg-stone-100 rounded-lg overflow-hidden border border-stone-100" id={`cart-item-img-box-${item.id}`}>
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Body info */}
                  <div className="flex-1 flex flex-col text-right" id={`cart-item-details-${item.id}`}>
                    <div className="flex justify-between items-start" id={`cart-item-header-${item.id}`}>
                      <h4 className="text-stone-900 font-medium text-sm line-clamp-1">{item.product.name}</h4>
                      <button
                        id={`btn-remove-from-cart-${item.id}`}
                        onClick={() => onRemoveItem(item.id)}
                        className="text-stone-400 hover:text-red-500 p-1 rounded-md transition-colors"
                        title="הסר פריט"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Meta specifics */}
                    <div className="flex flex-wrap gap-2 text-[10px] text-stone-500 mt-1" id={`cart-item-meta-${item.id}`}>
                      {item.selectedSize && (
                        <span className="bg-stone-100 px-2 py-0.5 rounded-md font-sans">
                          מידה: <span className="text-stone-850 font-semibold">{item.selectedSize}</span>
                        </span>
                      )}
                      {item.selectedColor && (
                        <span className="bg-stone-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                          צבע:
                          <span
                            className="inline-block w-2.5 h-2.5 rounded-full border border-stone-300"
                            style={{ backgroundColor: item.selectedColor }}
                          />
                        </span>
                      )}
                    </div>

                    {/* Numeric adjust & Price line */}
                    <div className="flex items-center justify-between mt-3" id={`cart-item-footer-${item.id}`}>
                      <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50 h-7" id={`cart-item-qty-adjust-${item.id}`}>
                        <button
                          id={`btn-cart-qty-dec-${item.id}`}
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          disabled={item.quantity <= 1}
                          className="px-2 text-stone-500 hover:text-stone-800 disabled:opacity-40 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-medium font-sans text-stone-800">{item.quantity}</span>
                        <button
                          id={`btn-cart-qty-inc-${item.id}`}
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="px-2 text-stone-500 hover:text-stone-800 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-stone-900 font-semibold text-sm font-sans" id={`cart-item-price-${item.id}`}>
                        ₪{(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pricing totals & Checkout footer */}
          {items.length > 0 && (
            <div className="border-t border-stone-200 bg-white p-6 space-y-4" id="cart-drawer-footer">
              <div className="space-y-2 text-xs text-stone-600 font-sans" id="cart-drawer-summary">
                <div className="flex justify-between">
                  <span>סכום ביניים:</span>
                  <span className="font-semibold text-stone-850">₪{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>דמי משלוח:</span>
                  <span>{shippingCost === 0 ? 'חינם ✦' : `₪${shippingCost}`}</span>
                </div>
                {subtotal < freeShippingThreshold && (
                  <div className="bg-amber-50 text-amber-900 p-2.5 rounded-lg text-[11px] text-center" id="cart-shipping-notice">
                    הוסיפו פריטים בשווי <strong>₪{(freeShippingThreshold - subtotal).toLocaleString()}</strong> וקבלו <strong>משלוח חינם!</strong>
                  </div>
                )}
                <div className="flex justify-between text-base text-stone-950 pt-2 border-t border-stone-100 font-semibold">
                  <span>סה״כ לתשלום:</span>
                  <span>₪{total.toLocaleString()}</span>
                </div>
              </div>

              <button
                id="btn-cart-checkout-trigger"
                onClick={onCheckout}
                className="w-full bg-stone-900 hover:bg-stone-800 text-white py-3.5 rounded-xl font-medium text-sm transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center gap-2"
              >
                <span>המשך לתשלום מאובטח</span>
              </button>

              <p className="text-center text-[10px] text-stone-400 select-none">
                רכישה מאובטחת SSL | החזרות והחלפות קלות עד 14 יום
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
