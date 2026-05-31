/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, Heart, Eye, ShoppingCart, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export default function ProductCard({
  product,
  onQuickView,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}: ProductCardProps) {
  const [selectedSize, setSelectedSize] = React.useState(product.sizes[0] || 'S');
  const [selectedColor, setSelectedColor] = React.useState(product.colors[0] || '#000000');
  const [isAdded, setIsAdded] = React.useState(false);

  const discount = product.listPrice ? Math.round(((product.listPrice - product.price) / product.listPrice) * 100) : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    onAddToCart(product, selectedSize, selectedColor);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(product);
  };

  const getColorName = (hex: string) => {
    if (!product.colors || !product.colorNames) return '';
    const idx = product.colors.indexOf(hex);
    return idx !== -1 ? product.colorNames[idx] : '';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 font-sans cursor-pointer h-full"
      onClick={() => onQuickView(product)}
      id={`product-card-${product.id}`}
    >
      {/* Upper Badges & Heart Action */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between" id={`card-badges-${product.id}`}>
        <div className="flex flex-col gap-1" id={`card-tag-col-${product.id}`}>
          {product.featured && (
            <span className="bg-amber-900/90 backdrop-blur-xs text-stone-50 text-[10px] px-2.5 py-1 rounded-full font-light tracking-wide shadow-sm" id={`tag-featured-${product.id}`}>
              מומלץ הבית
            </span>
          )}
          {discount > 0 && (
            <span className="bg-emerald-850 bg-emerald-700 text-stone-50 text-[10px] px-2.5 py-1 rounded-full font-light tracking-wide shadow-sm" id={`tag-discount-${product.id}`}>
              מבצע {discount}%-
            </span>
          )}
          {!product.inStock && (
            <span className="bg-stone-500/90 text-stone-50 text-[10px] px-2.5 py-1 rounded-full font-light tracking-wide" id={`tag-sold-out-${product.id}`}>
              אזל מהמלאי
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          id={`btn-wishlist-card-${product.id}`}
          onClick={handleWishlist}
          className="p-2.5 bg-white/80 backdrop-blur-xs hover:bg-white text-stone-700 hover:text-red-500 rounded-full shadow-sm hover:shadow-md transition-all duration-200"
          title={isWishlisted ? "הסר מהמועדפים" : "הוסף למועדפים"}
        >
          <Heart className={`w-4 h-4 transition-transform duration-200 ${isWishlisted ? 'fill-red-500 text-red-500 scale-110' : ''}`} />
        </button>
      </div>

      {/* Image Gallery Thumb / Showcase Wrapper */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-stone-100" id={`card-image-wrapper-${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          id={`card-img-${product.id}`}
        />
        
        {/* Quick Review / Eye Overlay on Desktop */}
        <div className="absolute inset-0 bg-stone-900/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2" id={`image-overlay-${product.id}`}>
          <span className="bg-white/95 text-stone-900 text-xs px-3.5 py-2.5 rounded-full shadow-lg flex items-center gap-1.5 font-medium transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <Eye className="w-4 h-4" />
            צפייה מהירה
          </span>
        </div>
      </div>

      {/* Product Information Details body */}
      <div className="flex flex-col flex-1 p-5" id={`card-info-box-${product.id}`}>
        <div className="flex items-center justify-between text-[11px] text-stone-400 font-light tracking-wider uppercase mb-1" id={`card-meta-${product.id}`}>
          <span id={`card-category-${product.id}`}>{product.category}</span>
          <div className="flex items-center gap-1" id={`card-rating-stars-${product.id}`}>
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="font-sans font-medium text-stone-600" id={`card-rating-val-${product.id}`}>{product.rating}</span>
          </div>
        </div>

        <h3 className="text-stone-900 font-medium text-sm lg:text-base leading-tight group-hover:text-amber-900 transition-colors line-clamp-1 mb-1.5" id={`card-title-${product.id}`}>
          {product.name}
        </h3>

        <p className="text-stone-500 text-xs leading-relaxed line-clamp-2 mb-4" id={`card-desc-${product.id}`}>
          {product.description}
        </p>

        {/* Product Customizer Selector Options */}
        {product.inStock && (
          <div className="flex flex-col gap-2.5 mb-4 border-t border-stone-100 pt-3 text-right" onClick={(e) => e.stopPropagation()} id={`card-selectors-${product.id}`}>
            {/* Color Select */}
            {product.colors.length > 1 && (
              <div className="flex items-center justify-between" id={`card-color-row-${product.id}`}>
                <span className="text-[10px] text-stone-400 font-light">צבע: <span className="text-stone-600 font-medium">{getColorName(selectedColor)}</span></span>
                <div className="flex gap-1.5 h-6 items-center" id={`card-color-list-${product.id}`}>
                  {product.colors.map((hex) => (
                    <button
                      id={`card-color-opt-${product.id}-${hex}`}
                      key={hex}
                      onClick={() => setSelectedColor(hex)}
                      className={`w-4.5 h-4.5 rounded-full border transition-all duration-200 ${
                        selectedColor === hex ? 'border-stone-900 scale-110 shadow-sm ring-1 ring-stone-900/30' : 'border-transparent scale-90 opacity-80 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: hex }}
                      title={getColorName(hex)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes Select */}
            {product.sizes.length > 1 && (
              <div className="flex items-center justify-between" id={`card-size-row-${product.id}`}>
                <span className="text-[10px] text-stone-400 font-light">מידה חופשית:</span>
                <div className="flex gap-1" id={`card-size-list-${product.id}`}>
                  {product.sizes.map((sz) => (
                    <button
                      id={`card-size-opt-${product.id}-${sz}`}
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`text-[10px] w-6 h-6 flex items-center justify-center rounded border font-sans font-medium transition-all ${
                        selectedSize === sz
                          ? 'bg-stone-900 border-stone-900 text-white'
                          : 'border-stone-200 text-stone-500 hover:border-stone-400 hover:text-stone-800'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Price Tag & Add-to-cart layout footer */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-stone-100" id={`card-footer-${product.id}`}>
          {/* Prices block */}
          <div className="flex flex-col text-right font-sans" id={`card-prices-${product.id}`}>
            <span className="text-stone-900 font-semibold text-base" id={`card-price-main-${product.id}`}>
              ₪{product.price.toLocaleString()}
            </span>
            {product.listPrice && (
              <span className="text-stone-400 text-xs line-through" id={`card-price-old-${product.id}`}>
                ₪{product.listPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Cart add button */}
          <button
            id={`btn-add-cart-card-${product.id}`}
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium tracking-wide transition-all duration-300 w-auto ${
              !product.inStock
                ? 'bg-stone-100 text-stone-400 cursor-not-allowed border border-stone-250'
                : isAdded
                ? 'bg-emerald-700 text-white border border-emerald-700'
                : 'bg-stone-900 text-white hover:bg-stone-800 border border-stone-900'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>נוסף!</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
                <span>הוספה</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
