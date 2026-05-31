/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Mail, Phone, MapPin, CreditCard, ChevronRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { CartItem, CustomerDetails, Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderPlace: (order: Order) => void;
  onClearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onOrderPlace,
  onClearCart,
}: CheckoutModalProps) {
  if (!isOpen) return null;

  const [paymentMethod, setPaymentMethod] = useState<'credit' | 'paypal' | 'bit'>('credit');
  const [isSuccess, setIsSuccess] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  // Form Fields State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  
  // Credit Card fields (if paymentMethod === 'credit')
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 299;
  const shippingCost = subtotal >= freeShippingThreshold ? 0 : 35;
  const total = subtotal + shippingCost;

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!fullName.trim()) errors.fullName = 'חובה להזין שם מלא';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errors.email = 'אימייל לא תקין';
    if (!phone.trim() || phone.length < 9) errors.phone = 'טלפון לא תקין';
    if (!address.trim()) errors.address = 'חובה למלא כתובת';
    if (!city.trim()) errors.city = 'נא להזין עיר';
    
    if (paymentMethod === 'credit') {
      if (cardNumber.replace(/\s+/g, '').length < 16) errors.cardNumber = 'מספר כרטיס לא תקין';
      if (!cardExpiry.includes('/')) errors.cardExpiry = 'תוקף לא תקין (MM/YY)';
      if (cardCvv.length < 3) errors.cardCvv = 'CVV שגוי';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const details: CustomerDetails = {
      fullName,
      email,
      phone,
      address,
      city,
      zipCode,
      paymentMethod,
      cardNumber: paymentMethod === 'credit' ? `**** **** **** ${cardNumber.slice(-4)}` : undefined,
    };

    const orderObj: Order = {
      id: `order-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('he-IL', { year: 'numeric', month: '2-digit', day: '2-digit' }),
      items: cartItems.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        size: item.selectedSize,
        color: item.selectedColor,
        image: item.product.image,
      })),
      subtotal,
      shipping: shippingCost,
      total,
      customerDetails: details,
      status: 'PENDING',
    };

    onOrderPlace(orderObj);
    setPlacedOrder(orderObj);
    setIsSuccess(true);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto font-sans bg-stone-900/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6" dir="rtl" id="checkout-modal-root">
      {/* Backdrop */}
      <div className="fixed inset-0 transition-opacity" onClick={onClose} />

      {/* Main modal surface container */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-4xl z-10 max-h-[92vh] flex flex-col border border-stone-200"
        id="checkout-modal"
      >
        {/* Header bar */}
        <div className="px-6 py-4.5 border-b border-stone-200 flex items-center justify-between" id="checkout-header">
          <h2 className="text-base sm:text-lg font-semibold text-stone-950 flex items-center gap-2">
            <span>קופה מאובטחת</span>
            <ShieldCheck className="w-4.5 h-4.5 text-emerald-600" />
          </h2>
          <button id="btn-close-checkout" onClick={onClose} className="p-2 hover:bg-stone-50 rounded-lg text-stone-400 hover:text-stone-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Placement screen */}
        {isSuccess && placedOrder ? (
          <div className="flex-1 overflow-y-auto p-8 text-center space-y-6 flex flex-col items-center justify-center" id="checkout-success-view">
            <div className="relative" id="success-icon-backplate">
              <div className="absolute inset-0 bg-emerald-100 rounded-full scale-120 blur-sm opacity-50" />
              <CheckCircle2 className="w-16 h-16 text-emerald-600 relative z-10 animate-bounce" />
            </div>

            <div className="space-y-2 max-w-md mx-auto" id="success-message">
              <h3 className="text-xl font-bold text-stone-900">ההזמנה התקבלה בהצלחה!</h3>
              <p className="text-xs text-stone-500">תודה שקניתם בסטודיו בוטיק. צוות הסטודיו שלנו כבר החל להכין את פריטי האופנה שבחרתם.</p>
            </div>

            {/* Simulated Receipt details list */}
            <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 text-right w-full max-w-md text-xs space-y-3.5" id="receipt-details">
              <div className="flex justify-between font-sans border-b border-stone-150 pb-2" id="receipt-meta-row">
                <span className="text-stone-500">מספר הזמנה: <strong className="text-stone-850 font-bold font-mono">{placedOrder.id}</strong></span>
                <span className="text-stone-500">תאריך: <strong>{placedOrder.date}</strong></span>
              </div>

              <div className="space-y-2 max-h-40 overflow-y-auto" id="receipt-items">
                {placedOrder.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between items-center text-stone-700" id={`receipt-item-${idx}`}>
                    <span>{it.productName} <span className="text-stone-400">({it.size} | {it.color})</span> <strong className="font-sans font-medium text-[11px]">x{it.quantity}</strong></span>
                    <span className="font-sans font-medium">₪{(it.price * it.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-stone-200 pt-3 space-y-1.5 text-stone-500 font-sans" id="receipt-totals">
                <div className="flex justify-between">
                  <span>סכום ביניים:</span>
                  <span>₪{placedOrder.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>משלוח עד הבית:</span>
                  <span>{placedOrder.shipping === 0 ? 'חינם ✦' : `₪${placedOrder.shipping}`}</span>
                </div>
                <div className="flex justify-between text-sm text-stone-900 font-bold border-t border-stone-150 pt-1.5">
                  <span>סה״כ חויב:</span>
                  <span>₪{placedOrder.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="border-t border-stone-200 pt-3 flex flex-col gap-1 text-[11px] text-stone-500" id="receipt-shipping-address">
                <span><strong>נמען:</strong> {placedOrder.customerDetails.fullName}</span>
                <span><strong>כתובת משלוח:</strong> {placedOrder.customerDetails.address}, {placedOrder.customerDetails.city}</span>
                <span><strong>טלפון ליצירת קשר:</strong> {placedOrder.customerDetails.phone}</span>
              </div>
            </div>

            <button
              id="btn-close-and-restart"
              onClick={onClose}
              className="bg-stone-900 text-stone-100 hover:bg-stone-800 px-6 py-2.5 rounded-xl text-xs font-semibold"
            >
              המשך לשוטט בחנות
            </button>
          </div>
        ) : (
          /* Checkout Fields flow */
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-right" id="checkout-form">
            
            {/* Left side: Billing & Shipping details */}
            <div className="md:col-span-7 space-y-6" id="checkout-billing-fields">
              <div className="space-y-4" id="shipping-address-block">
                <h3 className="text-sm font-semibold text-stone-900 border-b border-stone-100 pb-2 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-stone-500" />
                  <span>1. פרטי המשלוח וכתובת</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5" id="shipping-form-grid">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] text-stone-500">שם מלא לנמען:</label>
                    <input
                      id="checkout-name"
                      type="text"
                      placeholder="ישראל ישראלי"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full text-xs px-3.5 py-2 rounded-xl bg-stone-50 border focus:outline-none focus:bg-white focus:border-stone-400 ${
                        formErrors.fullName ? 'border-red-500' : 'border-stone-200'
                      }`}
                    />
                    {formErrors.fullName && <span className="text-[10px] text-red-500">{formErrors.fullName}</span>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] text-stone-500">כתובת אימייל לעדכונים:</label>
                    <input
                      id="checkout-email"
                      type="email"
                      placeholder="name@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full text-xs px-3.5 py-2 rounded-xl bg-stone-50 border focus:outline-none focus:bg-white focus:border-stone-400 ${
                        formErrors.email ? 'border-red-500' : 'border-stone-200'
                      }`}
                    />
                    {formErrors.email && <span className="text-[10px] text-red-500">{formErrors.email}</span>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] text-stone-500">מספר טלפון לתיאום שליחים:</label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      placeholder="050-1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full text-xs px-3.5 py-2 rounded-xl bg-stone-50 border focus:outline-none focus:bg-white focus:border-stone-400 ${
                        formErrors.phone ? 'border-red-500' : 'border-stone-200'
                      }`}
                    />
                    {formErrors.phone && <span className="text-[10px] text-red-500">{formErrors.phone}</span>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] text-stone-500">רחוב ומספר בית:</label>
                    <input
                      id="checkout-street"
                      type="text"
                      placeholder="רחוב הירקון 12"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={`w-full text-xs px-3.5 py-2 rounded-xl bg-stone-50 border focus:outline-none focus:bg-white focus:border-stone-400 ${
                        formErrors.address ? 'border-red-500' : 'border-stone-200'
                      }`}
                    />
                    {formErrors.address && <span className="text-[10px] text-red-500">{formErrors.address}</span>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] text-stone-500">עיר / יישוב:</label>
                    <input
                      id="checkout-city"
                      type="text"
                      placeholder="תל אביב יפו"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={`w-full text-xs px-3.5 py-2 rounded-xl bg-stone-50 border focus:outline-none focus:bg-white focus:border-stone-400 ${
                        formErrors.city ? 'border-red-500' : 'border-stone-200'
                      }`}
                    />
                    {formErrors.city && <span className="text-[10px] text-red-500">{formErrors.city}</span>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] text-stone-500">מיקוד דואר (אופציונלי):</label>
                    <input
                      id="checkout-zip"
                      type="text"
                      placeholder="61000"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      className="w-full text-xs px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:bg-white focus:border-stone-400"
                    />
                  </div>
                </div>
              </div>

              {/* Secure Payment details choice */}
              <div className="space-y-4 pt-2" id="payment-choice-block">
                <h3 className="text-sm font-semibold text-stone-900 border-b border-stone-100 pb-2 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-stone-500" />
                  <span>2. אמצעי תשלום מאובטח</span>
                </h3>

                {/* Switchers icons */}
                <div className="grid grid-cols-3 gap-3" id="payment-selector-tabs">
                  <button
                    id="btn-pay-credit"
                    type="button"
                    onClick={() => setPaymentMethod('credit')}
                    className={`p-3.5 border rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all duration-250 ${
                      paymentMethod === 'credit'
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 text-stone-600 hover:bg-stone-50/50'
                    }`}
                  >
                    <CreditCard className="w-5 h-5" />
                    <span className="text-xs font-semibold">כרטיס אשראי</span>
                  </button>
                  <button
                    id="btn-pay-paypal"
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    className={`p-3.5 border rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all duration-250 ${
                      paymentMethod === 'paypal'
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 text-stone-600 hover:bg-stone-50/50'
                    }`}
                  >
                    <span className="font-serif font-black italic tracking-tight text-sm">PayPal</span>
                    <span className="text-xs">פייפאל חכם</span>
                  </button>
                  <button
                    id="btn-pay-bit"
                    type="button"
                    onClick={() => setPaymentMethod('bit')}
                    className={`p-3.5 border rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all duration-250 ${
                      paymentMethod === 'bit'
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 text-stone-600 hover:bg-stone-50/50'
                    }`}
                  >
                    <span className="text-xs font-black select-none bg-emerald-500 font-sans text-stone-50 px-2 py-0.5 rounded-md">bit</span>
                    <span className="text-xs">אפליקציית ביט</span>
                  </button>
                </div>

                {/* Sub Forms based on Choice */}
                {paymentMethod === 'credit' && (
                  <div className="grid grid-cols-12 gap-3.5 bg-stone-50 p-4 rounded-2xl border border-stone-200" id="credit-form">
                    <div className="col-span-12 flex flex-col gap-1.5">
                      <label className="text-[10px] text-stone-500">מספר כרטיס אשראי:</label>
                      <input
                        id="card-number-input"
                        type="text"
                        placeholder="4580 1234 5678 9010"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        maxLength={19}
                        className={`w-full text-xs px-3.5 py-2 rounded-lg bg-white border focus:outline-none focus:border-stone-400 font-sans ${
                          formErrors.cardNumber ? 'border-red-500' : 'border-stone-150'
                        }`}
                      />
                      {formErrors.cardNumber && <span className="text-[9px] text-red-500">{formErrors.cardNumber}</span>}
                    </div>

                    <div className="col-span-6 flex flex-col gap-1.5">
                      <label className="text-[10px] text-stone-500">תוקף (MM/YY):</label>
                      <input
                        id="card-expiry-input"
                        type="text"
                        placeholder="12/28"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className={`w-full text-xs px-3.5 py-2 rounded-lg bg-white border focus:outline-none focus:border-stone-400 font-sans ${
                          formErrors.cardExpiry ? 'border-red-500' : 'border-stone-150'
                        }`}
                      />
                      {formErrors.cardExpiry && <span className="text-[9px] text-red-500">{formErrors.cardExpiry}</span>}
                    </div>

                    <div className="col-span-6 flex flex-col gap-1.5">
                      <label className="text-[10px] text-stone-500">קוד CVV (3 ספרות מאחור):</label>
                      <input
                        id="card-cvv-input"
                        type="text"
                        placeholder="808"
                        maxLength={3}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className={`w-full text-xs px-3.5 py-2 rounded-lg bg-white border focus:outline-none focus:border-stone-400 font-sans ${
                          formErrors.cardCvv ? 'border-red-500' : 'border-stone-150'
                        }`}
                      />
                      {formErrors.cardCvv && <span className="text-[9px] text-red-500">{formErrors.cardCvv}</span>}
                    </div>
                  </div>
                )}

                {paymentMethod === 'paypal' && (
                  <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-200 text-center text-xs text-amber-900" id="paypal-sim-info">
                    חיבור מאובטח ישיר לחשבון ה-PayPal שלך ייפתח עם השלמת ההזמנה.
                  </div>
                )}

                {paymentMethod === 'bit' && (
                  <div className="bg-emerald-50 text-emerald-900 p-4 rounded-2xl border border-emerald-200 text-center text-xs" id="bit-sim-info">
                    בקשת תשלום מאובטחת תישלח ישירות למספר הטלפון הנייד {phone || 'שתזין למעלה'} באפליקציית ביט.
                  </div>
                )}
              </div>
            </div>

            {/* Right side: Cart Summary sidebar */}
            <div className="md:col-span-5 bg-stone-50 p-6 rounded-2xl border border-stone-200 flex flex-col justify-between" id="checkout-sidebar-summary">
              <div className="space-y-4" id="checkout-summary-blocks">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">סיכום ההזמנה שלך:</h3>
                
                {/* List items */}
                <div className="space-y-3 max-h-48 overflow-y-auto pr-1" id="checkout-summary-items">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-3 text-xs" id={`checkout-summary-item-${item.id}`}>
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 object-cover rounded-lg border border-stone-200"
                      />
                      <div className="flex-1 text-right flex flex-col justify-center" id={`checkout-summary-item-details-${item.id}`}>
                        <span className="font-medium text-stone-900 line-clamp-1">{item.product.name}</span>
                        <div className="flex items-center gap-2 text-[10px] text-stone-400 font-sans">
                          <span>מידה: {item.selectedSize}</span>
                          <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: item.selectedColor }} />
                          <span>כמות: {item.quantity}</span>
                        </div>
                      </div>
                      <span className="font-mono font-medium self-center">₪{(item.product.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                {/* Sub totals list */}
                <div className="border-t border-stone-200 pt-4 space-y-2 text-xs text-stone-600 font-sans" id="checkout-totals-list">
                  <div className="flex justify-between">
                    <span>סכום ביניים:</span>
                    <span>₪{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>משלוח עד הבית:</span>
                    <span>{shippingCost === 0 ? 'חינם ✦' : `₪${shippingCost}`}</span>
                  </div>
                  {shippingCost > 0 && (
                    <div className="text-[10px] text-amber-800 bg-amber-50 p-1.5 rounded-lg text-center font-sans">
                      הוסיפו עוד ₪{(freeShippingThreshold - subtotal).toLocaleString()} לקבלת משלוח חינם!
                    </div>
                  )}
                  <div className="flex justify-between text-base text-stone-950 font-bold border-t border-stone-150 pt-2.5">
                    <span>סה״כ לתשלום:</span>
                    <span>₪{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Action buttons CTA button */}
              <div className="space-y-3 pt-6" id="checkout-submit-block">
                <button
                  id="btn-confirm-checkout"
                  type="submit"
                  className="w-full bg-stone-900 hover:bg-stone-800 text-white py-3.5 rounded-xl font-medium text-xs tracking-wider transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>אשר והשלם הזמנה (₪{total.toLocaleString()})</span>
                </button>

                <p className="text-center text-[10px] text-stone-400 font-light leading-normal select-none">
                  בלחיצה על כפתור האישור, אתה מסכים לתנאי השימוש ומדיניות הפרטיות של הסטודיו.
                </p>
              </div>
            </div>

          </form>
        )}
      </motion.div>
    </div>
  );
}
