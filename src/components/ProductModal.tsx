/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, Send, AlertCircle, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Review } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddReview: (productId: string, newReview: Review) => void;
}

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
  onAddReview,
}: ProductModalProps) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'S');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '#000000');
  const [isAdded, setIsAdded] = useState(false);

  // Review fields
  const [author, setAuthor] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const discount = product.listPrice ? Math.round(((product.listPrice - product.price) / product.listPrice) * 100) : 0;

  const handleAddToCart = () => {
    if (!product.inStock) return;
    onAddToCart(product, selectedSize, selectedColor);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) {
      setReviewError('אנא מלאו את כל שדות הביקורת.');
      return;
    }

    const reviewObj: Review = {
      id: `rev-${Date.now()}`,
      author: author.trim(),
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
    };

    onAddReview(product.id, reviewObj);
    setAuthor('');
    setComment('');
    setRating(5);
    setReviewError('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  const getColorName = (hex: string) => {
    if (!product.colors || !product.colorNames) return '';
    const idx = product.colors.indexOf(hex);
    return idx !== -1 ? product.colorNames[idx] : '';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-4 sm:p-6 md:p-10" dir="rtl" id="product-modal-root">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-xs transition-opacity" onClick={onClose} />

      {/* Modal element */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-4xl z-10 max-h-[90vh] flex flex-col border border-stone-200"
        id={`modal-${product.id}`}
      >
        {/* Close Button Button */}
        <button
          id="btn-close-modal"
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-full bg-white/90 hover:bg-stone-100 text-stone-700 shadow-sm hover:shadow-md transition-all z-20"
          title="סגור"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8" id="modal-scrollable-body">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="modal-grid-layout">
            {/* Right Side: Product Image Display */}
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-stone-50 border border-stone-200" id="modal-image-col">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                id="modal-main-img"
              />
              
              {/* Badges Overlay */}
              <div className="absolute top-4 right-4 flex flex-col gap-1.5" id="modal-badges-overlay">
                {product.featured && (
                  <span className="bg-amber-900/95 text-stone-50 text-[10px] uppercase font-light tracking-widest px-3 py-1.5 rounded-full shadow-sm">
                    סדרת סטודיו מיוחדת
                  </span>
                )}
                {discount > 0 && (
                  <span className="bg-emerald-700 text-stone-50 text-[10px] font-semibold px-3 py-1.5 rounded-full shadow-sm">
                    הנחת מועדון {discount}%-
                  </span>
                )}
              </div>
            </div>

            {/* Left Side: Product Specs & Information details */}
            <div className="flex flex-col text-right justify-between" id="modal-info-col">
              <div id="modal-info-blocks">
                <span className="text-xs uppercase tracking-wider text-stone-400 font-light block mb-1" id="modal-category">
                  {product.category}
                </span>
                
                <h1 className="text-xl sm:text-2xl font-semibold text-stone-900 leading-snug mb-2" id="modal-title">
                  {product.name}
                </h1>

                {/* Stars average rating */}
                <div className="flex items-center gap-1.5 mb-4" id="modal-rating-block">
                  <div className="flex text-amber-500" id="modal-rating-stars">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${s <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-stone-500 font-sans">({product.rating} מתוך 5)</span>
                </div>

                {/* Description description text */}
                <p className="text-stone-600 text-sm leading-relaxed mb-6 whitespace-pre-line" id="modal-description">
                  {product.description}
                </p>

                {/* Selectors section */}
                {product.inStock && (
                  <div className="space-y-4 mb-6 border-t border-b border-stone-100 py-4" id="modal-customizers">
                    {/* Size Selector options */}
                    {product.sizes.length > 0 && (
                      <div className="space-y-2" id="modal-size-box">
                        <label className="text-xs font-semibold text-stone-800 block">בחר מידה:</label>
                        <div className="flex gap-2 flex-wrap" id="modal-sizes-list">
                          {product.sizes.map((sz) => (
                            <button
                              id={`modal-size-opt-${sz}`}
                              key={sz}
                              onClick={() => setSelectedSize(sz)}
                              className={`text-xs px-3.5 py-1.5 rounded-lg border font-sans font-medium transition-all ${
                                selectedSize === sz
                                  ? 'bg-stone-900 border-stone-900 text-white shadow-xs'
                                  : 'border-stone-200 text-stone-600 hover:border-stone-400'
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Color Selector options */}
                    {product.colors.length > 0 && (
                      <div className="space-y-2" id="modal-color-box">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-semibold text-stone-800 block">בחר צבע:</label>
                          <span className="text-xs text-stone-500 font-sans">{getColorName(selectedColor)}</span>
                        </div>
                        <div className="flex gap-2.5 items-center" id="modal-colors-list">
                          {product.colors.map((hex) => (
                            <button
                              id={`modal-color-opt-${hex}`}
                              key={hex}
                              onClick={() => setSelectedColor(hex)}
                              className={`w-7 h-7 rounded-full border transition-all ${
                                selectedColor === hex
                                  ? 'border-stone-900 scale-110 ring-2 ring-stone-900/20'
                                  : 'border-transparent scale-95 hover:scale-100'
                              }`}
                              style={{ backgroundColor: hex }}
                              title={getColorName(hex)}
                            >
                              {selectedColor === hex && (
                                <span className="block w-1.5 h-1.5 bg-white rounded-full mx-auto" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Buying CTA elements footer */}
              <div className="space-y-3 pt-2" id="modal-cta-footer">
                <div className="flex items-center justify-between" id="modal-pricing-row">
                  <div className="flex flex-col text-right font-sans" id="modal-prices">
                    <span className="text-stone-400 text-xs tracking-wide">מחיר בוטיק</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-stone-950 font-bold text-2xl" id="modal-price-main">
                        ₪{product.price.toLocaleString()}
                      </span>
                      {product.listPrice && (
                        <span className="text-stone-400 text-sm line-through" id="modal-price-old">
                          ₪{product.listPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <span className={`text-xs px-3 py-1.5 rounded-lg ${
                    product.inStock 
                      ? 'bg-amber-50 text-amber-900 border border-amber-250' 
                      : 'bg-stone-100 text-stone-400'
                  }`} id="modal-stock-badge">
                    {product.inStock ? 'זמין למשלוח מיידי' : 'אזל מהמלאי בשלב זה'}
                  </span>
                </div>

                <div className="flex gap-3" id="modal-action-buttons">
                  <button
                    id="btn-add-cart-modal"
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-medium text-sm transition-all duration-300 shadow-xs ${
                      !product.inStock
                        ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                        : isAdded
                        ? 'bg-emerald-700 text-white'
                        : 'bg-stone-900 text-white hover:bg-stone-850'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{isAdded ? 'נוסף בהצלחה לעגלה!' : 'הוסף לסל הקניות'}</span>
                  </button>

                  <button
                    id="btn-wishlist-toggle-modal"
                    onClick={() => onToggleWishlist(product)}
                    className={`px-4 bg-stone-100 hover:bg-stone-200/70 text-stone-700 rounded-xl transition-colors flex items-center justify-center ${
                      isWishlisted ? 'text-red-500 hover:text-red-600' : ''
                    }`}
                    title={isWishlisted ? 'הסר מהמועדפים' : 'הוסף למועדפים'}
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Customer Review Feedback Section */}
          <div className="mt-12 border-t border-stone-200 pt-8" id="modal-reviews-section">
            <h3 className="text-base font-semibold text-stone-950 text-right mb-6 select-none">חוות דעת וביקורות של רוכשים:</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="modal-reviews-grid">
              {/* Reviews List */}
              <div className="space-y-4 max-h-72 overflow-y-auto pr-1" id="modal-reviews-list">
                {product.reviews.length === 0 ? (
                  <p className="text-stone-400 text-xs italic text-right py-4">טרם נכתבו ביקורות על פריט זה. היו הראשונים להמליץ!</p>
                ) : (
                  product.reviews.map((rev) => (
                    <div key={rev.id} className="bg-stone-100/50 p-4 rounded-xl text-right border border-stone-100" id={`review-item-${rev.id}`}>
                      <div className="flex justify-between items-center mb-1.5" id={`review-header-${rev.id}`}>
                        <span className="font-semibold text-xs text-stone-800">{rev.author}</span>
                        <span className="text-[10px] text-stone-400 font-sans">{rev.date}</span>
                      </div>
                      <div className="flex text-amber-500 mb-2" id={`review-score-${rev.id}`}>
                        {[1, 2, 3, 4, 5].map((st) => (
                          <Star key={st} className={`w-3.5 h-3.5 ${st <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`} />
                        ))}
                      </div>
                      <p className="text-stone-600 text-xs leading-relaxed" id={`review-text-${rev.id}`}>{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Add New Review Form */}
              <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200 text-right" id="modal-review-form-box">
                <h4 className="text-xs font-semibold text-stone-900 uppercase tracking-wider mb-3">הוספת ביקורת פומבית:</h4>
                <form onSubmit={handleReviewSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 gap-2" id="review-form-author-block">
                    <label className="text-[11px] text-stone-500">שם מלא:</label>
                    <input
                      id="review-input-name"
                      type="text"
                      placeholder="ישראל ישראלי"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full bg-white text-xs border border-stone-200 focus:outline-none focus:border-stone-400 px-3 py-2 rounded-lg"
                    />
                  </div>

                  {/* Stars Rating selection */}
                  <div className="flex items-center gap-2" id="review-form-stars-select">
                    <span className="text-[11px] text-stone-500">דירוג:</span>
                    <div className="flex gap-0.5" id="review-stars-interactive-list">
                      {[1, 2, 3, 4, 5].map((st) => (
                        <button
                          id={`review-star-rate-${st}`}
                          key={st}
                          type="button"
                          onClick={() => setRating(st)}
                          className="text-amber-500 hover:scale-110 transition-transform"
                        >
                          <Star className={`w-4 h-4 ${st <= rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2 border-stone-100" id="review-form-comment-block">
                    <label className="text-[11px] text-stone-500">פירוט חוות הדעת:</label>
                    <textarea
                      id="review-input-comment"
                      placeholder="איך הפריט יושב? איכות הבד? נשמח לשמוע..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      rows={3}
                      className="w-full bg-white text-xs border border-stone-200 focus:outline-none focus:border-stone-400 px-3 py-2 rounded-lg resize-none"
                    />
                  </div>

                  {reviewError && (
                    <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 p-2 rounded-lg" id="review-error-block">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{reviewError}</span>
                    </div>
                  )}

                  {reviewSuccess && (
                    <div className="text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-lg text-center" id="review-success-block">
                      ביקורתך התקבלה בהצלחה ותוצג מיידית! תודה רבה.
                    </div>
                  )}

                  <button
                    id="btn-submitting-review"
                    type="submit"
                    className="w-full text-xs font-semibold bg-stone-900 text-stone-100 hover:bg-stone-800 p-2.5 rounded-lg transition-transform flex items-center justify-center gap-1"
                  >
                    <span>שלח חוות דעת</span>
                    <Send className="w-3 h-3 shrink-0" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
