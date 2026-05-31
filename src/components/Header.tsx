/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingBag, Search, Heart, Menu, X, Settings2, Sliders, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logoImage from '../assets/images/studio_logo_pattern_1780019105272.png';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  wishlistCount: number;
  onWishlistClick: () => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isOwnerMode: boolean;
  onToggleOwnerMode: () => void;
  categories: string[];
}

export default function Header({
  cartCount,
  onCartClick,
  wishlistCount,
  onWishlistClick,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  isOwnerMode,
  onToggleOwnerMode,
  categories,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-stone-50/95 backdrop-blur-md border-b border-stone-200" id="main-header">
      {/* Upper Announcement Bar */}
      <div className="w-full bg-stone-900 text-stone-100 py-1.5 px-4 text-center text-xs tracking-wider font-extralight select-none" id="announcement-bar">
        <span>✦ משלוחים חינם בקנייה מעל 299 ₪ | שירות לקוחות אישי וזמין ✦</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between" dir="rtl" id="header-container">
        {/* Left Side: Actions (Cart, Wishlist, Settings) */}
        <div className="flex items-center gap-2 sm:gap-4 md:w-1/3" id="header-actions">
          {/* Cart Trigger */}
          <button
            id="btn-cart-toggle"
            onClick={onCartClick}
            className="relative p-2.5 text-stone-700 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-all duration-200"
            aria-label="עגלת קניות"
          >
            <ShoppingBag className="w-5.5 h-5.5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -left-1 bg-amber-700 text-stone-50 font-sans font-medium text-[10px] w-5 h-5 flex items-center justify-center rounded-full shadow-sm"
                  id="cart-badge"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Wishlist Trigger */}
          <button
            id="btn-wishlist-toggle"
            onClick={onWishlistClick}
            className="relative p-2.5 text-stone-700 hover:text-red-600 hover:bg-stone-100 rounded-full transition-all duration-200"
            aria-label="מועדפים"
          >
            <Heart className={`w-5.5 h-5.5 ${wishlistCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
            <AnimatePresence>
              {wishlistCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -left-1 bg-red-500 text-stone-50 font-sans font-medium text-[10px] w-5 h-5 flex items-center justify-center rounded-full shadow-sm"
                  id="wishlist-badge"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Owner Mode Toggle */}
          <button
            id="btn-owner-toggle"
            onClick={onToggleOwnerMode}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs transition-all duration-300 ${
              isOwnerMode
                ? 'bg-amber-900 border-amber-900 text-stone-100 font-medium'
                : 'border-stone-200 text-stone-600 hover:bg-stone-100'
            }`}
            title="מנהל החנות"
          >
            <Settings2 className="w-4 h-4" />
            <span className="hidden md:inline">{isOwnerMode ? 'מצב מנהל' : 'ניהול חנות'}</span>
          </button>
        </div>

        {/* Center: Brand & Logo */}
        <div className="flex flex-col items-center justify-center md:w-1/3 text-center" id="header-brand">
          <a href="#" className="flex flex-col items-center gap-1 group" id="brand-link">
            {/* Logo image with organic scribbled shape - custom sized */}
            <div className="relative w-16 h-16 flex items-center justify-center -my-2 overflow-visible select-none" id="logo-image-wrapper">
              {/* Subtle pulsing elegant light backplate */}
              <div className="absolute inset-0 bg-stone-200/40 rounded-full scale-90 blur-xl group-hover:scale-110 transition-transform duration-500" />
              
              <img
                src={logoImage}
                alt="בוטיק לוגו אומנותי"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.06)] scale-110 group-hover:scale-120 group-hover:rotate-2 transition-all duration-500 relative z-10"
                id="brand-logo"
              />
            </div>
            
            {/* Wordmark */}
            <div className="flex items-center gap-1 font-sans mt-1" id="brand-wordmark">
              <span className="text-xl font-bold tracking-tight text-amber-900">STUDIO</span>
            </div>
            <span className="text-[9px] uppercase tracking-[0.2em] font-light text-stone-500 -mt-0.5 select-none font-sans">Artistic Curations</span>
          </a>
        </div>

        {/* Right Side: Search & Mobile Navigation */}
        <div className="flex items-center md:justify-end gap-2 md:w-1/3" dir="ltr" id="header-search-menu">
          {/* Desktop Search Bar */}
          <div className="hidden md:flex items-center relative text-stone-700 font-sans" id="desktop-search-container">
            <input
              id="search-input-desktop"
              type="text"
              placeholder="חפש פריטי עיצוב ואופנה..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-48 lg:w-64 pr-10 pl-4 py-1.5 text-stone-800 text-xs placeholder-stone-400 bg-stone-100 hover:bg-stone-200/70 focus:bg-white border border-transparent focus:border-stone-300 rounded-full transition-all duration-300 focus:w-64 lg:focus:w-72"
              dir="rtl"
            />
            <Search className="w-4 h-4 absolute right-3.5 text-stone-400 pointer-events-none" />
            {searchQuery && (
              <button
                id="btn-search-clear-desktop"
                onClick={() => onSearchChange('')}
                className="absolute left-3 text-stone-400 hover:text-stone-600 px-0.5 text-xs font-semibold"
              >
                ✕
              </button>
            )}
          </div>

          {/* Search Trigger (Mobile only) */}
          <button
            id="btn-search-mobile-toggle"
            onClick={() => setIsSearchExpanded(!isSearchExpanded)}
            className="md:hidden p-2.5 text-stone-700 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-all duration-200"
            aria-label="חיפוש"
          >
            <Search className="w-5.2 h-5.2" />
          </button>

          {/* Hambuger Mobile Menu Trigger */}
          <button
            id="btn-mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2.5 text-stone-700 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-all duration-200"
            aria-label="תפריט ניווט"
          >
            {isMobileMenuOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
          </button>
        </div>
      </div>

      {/* Expanded Mobile Search Area */}
      <AnimatePresence>
        {isSearchExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-stone-100 border-b border-stone-200 py-3 px-4 font-sans"
            id="mobile-search-bar"
          >
            <div className="relative flex items-center justify-between" dir="rtl">
              <Search className="w-4 h-4 absolute right-3 text-stone-400 pointer-events-none" />
              <input
                id="search-input-mobile"
                type="text"
                placeholder="חפש פריטי עיצוב ואופנה..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pr-9 pl-8 py-2 text-stone-800 text-sm bg-white border border-stone-200 rounded-full focus:outline-none focus:border-stone-400"
                autoFocus
              />
              {searchQuery && (
                <button
                  id="btn-search-clear-mobile"
                  onClick={() => onSearchChange('')}
                  className="absolute left-3 text-stone-400 hover:text-stone-600 font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Desktop Navbar Layout */}
      <nav className="hidden md:flex w-full bg-stone-100/30 border-t border-stone-200/60 py-3.5 select-none" dir="rtl" id="desktop-navigation">
        <div className="max-w-7xl mx-auto px-4 flex justify-center gap-10 text-xs tracking-wider" id="navigation-links">
          <button
            id="nav-category-all"
            onClick={() => onCategoryChange('all')}
            className={`relative py-1 border-b-2 transition-all duration-300 uppercase ${
              activeCategory === 'all'
                ? 'border-stone-950 text-stone-950 font-medium'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            כל פריטי הבוטיק
          </button>
          {categories.map((category) => (
            <button
              id={`nav-category-${category.replace(/\s+/g, '-')}`}
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`relative py-1 border-b-2 transition-all duration-300 ${
                activeCategory === category
                  ? 'border-stone-950 text-stone-950 font-medium'
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Drawer Menu Layout */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-b border-stone-200 py-6 px-4 z-40 select-none font-sans"
            dir="rtl"
            id="mobile-navigation-drawer"
          >
            <div className="flex flex-col gap-4 text-sm" id="mobile-navigation-links">
              <span className="text-stone-400 text-xs uppercase tracking-wider border-b pb-1">קטגוריות בוטיק</span>
              <button
                id="mob-nav-category-all"
                onClick={() => {
                  onCategoryChange('all');
                  setIsMobileMenuOpen(false);
                }}
                className={`text-right py-2 px-3 rounded-lg transition-all ${
                  activeCategory === 'all'
                    ? 'bg-stone-100 text-stone-950 font-medium'
                    : 'text-stone-600 hover:bg-stone-50'
                }`}
              >
                כל פריטי הבוטיק
              </button>
              {categories.map((category) => (
                <button
                  id={`mob-nav-category-${category.replace(/\s+/g, '-')}`}
                  key={category}
                  onClick={() => {
                    onCategoryChange(category);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-right py-2 px-3 rounded-lg transition-all ${
                    activeCategory === category
                      ? 'bg-stone-100 text-stone-950 font-medium'
                      : 'text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  {category}
                </button>
              ))}

              <div className="border-t border-stone-100 pt-4 flex flex-col gap-2.5" id="mobile-owner-action-block">
                <button
                  id="mobile-owner-toggle-btn"
                  onClick={() => {
                    onToggleOwnerMode();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-stone-200 text-xs text-stone-700 hover:bg-stone-50 transition-all font-sans"
                >
                  <Settings2 className="w-4 h-4 text-stone-500" />
                  <span>{isOwnerMode ? 'מעבר למסך המשתמש' : 'ניהול קטלוג (מצב מנהל)'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
