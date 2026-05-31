/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LayoutDashboard, PlusCircle, ShoppingBag, Eye, Edit2, RotateCcw, TrendingUp, DollarSign, Package, Check, ClipboardList, Trash2, ArrowRight } from 'lucide-react';
import { Product, Order } from '../types';

interface OwnerDashboardProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  orders: Order[];
  onUpdateOrderStatus: (id: string, status: Order['status']) => void;
  onResetCatalogue: () => void;
}

export default function OwnerDashboard({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  orders,
  onUpdateOrderStatus,
  onResetCatalogue,
}: OwnerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'visuals' | 'add-product' | 'orders-list'>('visuals');
  
  // New Product state
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('אופנת נשים');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdPrice, setNewProdPrice] = useState(250);
  const [newProdListPrice, setNewProdListPrice] = useState('');
  const [newProdImage, setNewProdImage] = useState('');
  const [newProdSizes, setNewProdSizes] = useState('S, M, L');
  const [newProdColors, setNewProdColors] = useState('#2D3748, #E2E8F0');
  const [newProdColorNames, setNewProdColorNames] = useState('פחם, אפור');
  const [productSuccessMsg, setProductSuccessMsg] = useState('');

  // Editing Product state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState(0);
  const [editInStock, setEditInStock] = useState(true);

  // Stats Metrics calculated values
  const totalSales = orders.reduce((sum, ord) => sum + ord.total, 0);
  const ordersCount = orders.length;
  const avgOrderValue = ordersCount > 0 ? Math.round(totalSales / ordersCount) : 0;
  
  const handleAddNewProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim() || !newProdImage.trim()) {
      alert('אנא הזינו שם מוצר וקישור לתמונה כדי להמשיך.');
      return;
    }

    const sizesArr = newProdSizes.split(',').map((s) => s.trim()).filter(Boolean);
    const colorsArr = newProdColors.split(',').map((c) => c.trim()).filter(Boolean);
    const colorNamesArr = newProdColorNames.split(',').map((cn) => cn.trim()).filter(Boolean);

    const readyProduct: Product = {
      id: `pr-${Date.now()}`,
      name: newProdName.trim(),
      category: newProdCategory.trim(),
      description: newProdDesc.trim() || 'קולקציית עיצוב אישית וייחודית לבית ולארון האופנה שלכם.',
      price: Number(newProdPrice),
      listPrice: newProdListPrice ? Number(newProdListPrice) : undefined,
      image: newProdImage.trim(),
      rating: 5.0,
      sizes: sizesArr.length > 0 ? sizesArr : ['One Size'],
      colors: colorsArr.length > 0 ? colorsArr : ['#E2E8F0'],
      colorNames: colorNamesArr.length > 0 ? colorNamesArr : ['צבע גנרי'],
      inStock: true,
      reviews: [],
    };

    onAddProduct(readyProduct);
    
    // Clear state
    setNewProdName('');
    setNewProdDesc('');
    setNewProdPrice(250);
    setNewProdListPrice('');
    setNewProdImage('');
    setProductSuccessMsg('המוצר נוסף בהצלחה לקטלוג הבוטיק!');
    setTimeout(() => setProductSuccessMsg(''), 3000);
  };

  const startEditingProduct = (prod: Product) => {
    setEditingId(prod.id);
    setEditPrice(prod.price);
    setEditInStock(prod.inStock);
  };

  const saveProductEdits = (prod: Product) => {
    const updated: Product = {
      ...prod,
      price: editPrice,
      inStock: editInStock,
    };
    onUpdateProduct(updated);
    setEditingId(null);
  };

  return (
    <div className="bg-stone-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8 font-sans" dir="rtl" id="owner-dashboard-base">
      <div className="max-w-7xl mx-auto space-y-8" id="owner-container">
        
        {/* Header with Title & actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-stone-200" id="owner-header-bar">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-stone-900 flex items-center gap-2">
              <span>פאנל ניהול קטלוג והזמנות</span>
            </h1>
            <p className="text-xs text-stone-400 mt-1">נהלו את רשימת הפריטים, מלאים, מחירים וראו הזמנות המגיעות מהלקוחות בזמן אמת.</p>
          </div>

          <button
            id="btn-catalogue-reset"
            onClick={onResetCatalogue}
            className="flex items-center gap-1.5 px-3.5 py-2 hover:bg-red-50 text-red-600 border border-red-150 rounded-xl text-xs font-semibold transition-all duration-300"
            title="שחזור קוד קטלוג"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>איפוס ושחזור קטלוג ברירת מחדל</span>
          </button>
        </div>

        {/* Dash tab buttons selectors */}
        <div className="flex bg-stone-200/60 p-1 rounded-xl max-w-md" id="dash-tabs-switching">
          <button
            id="tab-dash-visuals"
            onClick={() => setActiveTab('visuals')}
            className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-all duration-200 ${
              activeTab === 'visuals' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <div className="flex items-center justify-center gap-1.5">
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>סקירה וקטלוג</span>
            </div>
          </button>
          
          <button
            id="tab-dash-add-product"
            onClick={() => setActiveTab('add-product')}
            className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-all duration-200 ${
              activeTab === 'add-product' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <div className="flex items-center justify-center gap-1.5">
              <PlusCircle className="w-3.5 h-3.5" />
              <span>הוספת מוצר</span>
            </div>
          </button>

          <button
            id="tab-dash-orders-list"
            onClick={() => setActiveTab('orders-list')}
            className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-all duration-200 ${
              activeTab === 'orders-list' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <div className="flex items-center justify-center gap-1.5">
              <ClipboardList className="w-3.5 h-3.5" />
              <span>הזמנות לקוח ({ordersCount})</span>
            </div>
          </button>
        </div>

        {/* SCREEN 1: Overview and Catalog items management */}
        {activeTab === 'visuals' && (
          <div className="space-y-6" id="view-visuals">
            {/* Analytical Widgets Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5" id="stats-widgets-grid">
              <div className="bg-white p-6 rounded-2xl border border-stone-200 flex items-center justify-between shadow-xs">
                <div className="text-right">
                  <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">סך מכירות (רווח מדורג)</span>
                  <span className="text-xl sm:text-2xl font-bold font-sans text-stone-900 block mt-1">₪{totalSales.toLocaleString()}</span>
                </div>
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-stone-200 flex items-center justify-between shadow-xs">
                <div className="text-right">
                  <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">הזמנות שטופלו</span>
                  <span className="text-xl sm:text-2xl font-bold font-sans text-stone-900 block mt-1">{ordersCount} הזמנות</span>
                </div>
                <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                  <Package className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-stone-200 flex items-center justify-between shadow-xs">
                <div className="text-right">
                  <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">ממוצע סל קניה</span>
                  <span className="text-xl sm:text-2xl font-bold font-sans text-stone-900 block mt-1">₪{avgOrderValue.toLocaleString()}</span>
                </div>
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Catalog list section */}
            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden" id="dash-catalog-table-box">
              <div className="p-5 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">פריטי הקטלוג הקיימים בחנות ({products.length})</h3>
              </div>

              <div className="overflow-x-auto" id="catalog-scroll-wrapper">
                <table className="w-full text-right text-xs">
                  <thead className="bg-stone-50 border-b border-stone-200 text-stone-500">
                    <tr>
                      <th className="p-4">מוצר</th>
                      <th className="p-4">קטגוריה</th>
                      <th className="p-4">מחיר נוכחי</th>
                      <th className="p-4">סטטוס מלאי</th>
                      <th className="p-4 text-left">פעולות מהירות</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {products.map((prod) => (
                      <tr key={prod.id} className="hover:bg-amber-50/10 transition-colors" id={`row-prod-${prod.id}`}>
                        {/* Title and image thumb */}
                        <td className="p-4 flex items-center gap-3">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 object-cover rounded-lg border border-stone-250"
                          />
                          <div>
                            <span className="font-semibold text-stone-900 block line-clamp-1">{prod.name}</span>
                            <span className="text-[10px] text-stone-400 font-sans">מזהה: {prod.id}</span>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="p-4 text-stone-600">{prod.category}</td>

                        {/* Price Adjust */}
                        <td className="p-4 font-sans font-semibold">
                          {editingId === prod.id ? (
                            <input
                              id={`edit-price-input-${prod.id}`}
                              type="number"
                              value={editPrice}
                              onChange={(e) => setEditPrice(Number(e.target.value))}
                              className="w-20 px-2 py-1 text-xs border border-stone-300 rounded focus:outline-none"
                            />
                          ) : (
                            <span>₪{prod.price.toLocaleString()}</span>
                          )}
                        </td>

                        {/* Stock Check */}
                        <td className="p-4">
                          {editingId === prod.id ? (
                            <select
                              id={`edit-stock-select-${prod.id}`}
                              value={editInStock ? 'yes' : 'no'}
                              onChange={(e) => setEditInStock(e.target.value === 'yes')}
                              className="text-xs px-2 py-1 border border-stone-300 rounded bg-white"
                            >
                              <option value="yes">יש מלאי</option>
                              <option value="no">אזל לחלוטין</option>
                            </select>
                          ) : (
                            <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                              prod.inStock ? 'bg-emerald-50 text-emerald-800' : 'bg-stone-100 text-stone-400'
                            }`}>
                              {prod.inStock ? 'זמין' : 'אזל'}
                            </span>
                          )}
                        </td>

                        {/* Actions Quick Actions */}
                        <td className="p-4 text-left">
                          <div className="flex items-center justify-end gap-2" id={`row-actions-${prod.id}`}>
                            {editingId === prod.id ? (
                              <button
                                id={`btn-save-edit-${prod.id}`}
                                onClick={() => saveProductEdits(prod)}
                                className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg flex items-center gap-1 font-semibold"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>שמור</span>
                              </button>
                            ) : (
                              <button
                                id={`btn-start-edit-${prod.id}`}
                                onClick={() => startEditingProduct(prod)}
                                className="p-1 px-2 hover:bg-stone-100 text-stone-600 hover:text-stone-900 rounded-md transition-colors"
                                title="ערוך מוצר"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                            )}

                            <button
                              id={`btn-del-prod-${prod.id}`}
                              onClick={() => {
                                if (confirm(`האם אתה בטוח שברצונך למחוק את "${prod.name}" לצמיתות מהקטלוג?`)) {
                                  onDeleteProduct(prod.id);
                                }
                              }}
                              className="p-1 px-2 hover:bg-red-50 text-red-400 hover:text-red-600 rounded-md transition-colors"
                              title="מחק מהקטלוג"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 2: Add brand New Product fields */}
        {activeTab === 'add-product' && (
          <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 space-y-6" id="view-add-product">
            <h3 className="text-base font-semibold text-stone-900 border-b border-stone-100 pb-3">הוספת פריט אופנה יוקרתי חדש לחנות</h3>
            
            <form onSubmit={handleAddNewProduct} className="grid grid-cols-1 md:grid-cols-2 gap-5 text-right" id="add-product-form">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-stone-800">שם הדגם / הפריט המעוצב *:</label>
                <input
                  id="add-prod-name"
                  type="text"
                  placeholder="למשל: שמלת משי פלואיד"
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:bg-white focus:border-stone-400"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5 bg-white">
                <label className="text-xs font-semibold text-stone-800">קטגוריה:</label>
                <select
                  id="add-prod-category"
                  value={newProdCategory}
                  onChange={(e) => setNewProdCategory(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:bg-white focus:border-stone-400"
                >
                  <option value="אופנת נשים">אופנת נשים</option>
                  <option value="אופנת גברים">אופנת גברים</option>
                  <option value="אביזרי אופנה">אביזרי אופנה</option>
                  <option value="עיצוב הבית">עיצוב הבית</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-xs font-semibold text-stone-800">תיאור ופרטים לשילוב בדגם (בחרו מילים מלטפות):</label>
                <textarea
                  id="add-prod-desc"
                  placeholder="ספרו על הבד, ההרגשה והעיצוב האמור..."
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  rows={3}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:bg-white focus:border-stone-400 resize-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-stone-800">מחיר מבוקש (₪) *:</label>
                <input
                  id="add-prod-price"
                  type="number"
                  placeholder="350"
                  value={newProdPrice}
                  onChange={(e) => setNewProdPrice(Number(e.target.value))}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:bg-white focus:border-stone-400"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-stone-800">מחיר קודם לטובת מבצע (אופציונלי):</label>
                <input
                  id="add-prod-listprice"
                  type="number"
                  placeholder="450"
                  value={newProdListPrice}
                  onChange={(e) => setNewProdListPrice(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:bg-white focus:border-stone-400"
                />
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-xs font-semibold text-stone-800">קישור לתמונת דוגמנית / פריט (כתובת URL חוקית):</label>
                <input
                  id="add-prod-image"
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:bg-white focus:border-stone-400 font-mono text-[10px]"
                  required
                />
              </div>

              {/* Sizes and Colors configs */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-stone-800">מידות (מופרדות בפסיקים):</label>
                <input
                  id="add-prod-sizes"
                  type="text"
                  placeholder="S, M, L, XL"
                  value={newProdSizes}
                  onChange={(e) => setNewProdSizes(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:bg-white focus:border-stone-400 font-sans"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-stone-800">צבעים בקוד HEX (מופרדים בפסיקים):</label>
                <input
                  id="add-prod-colors"
                  type="text"
                  placeholder="#2D3748, #E2E8F0, #D69E2E"
                  value={newProdColors}
                  onChange={(e) => setNewProdColors(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:bg-white focus:border-stone-400 font-mono text-[11px]"
                />
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-xs font-semibold text-stone-800">שמות הצבעים בעברית (בהתאמה מושלמת לפסיקים):</label>
                <input
                  id="add-prod-colornames"
                  type="text"
                  placeholder="פחם עמוק, לבן פנינה, חרדל חם"
                  value={newProdColorNames}
                  onChange={(e) => setNewProdColorNames(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:bg-white focus:border-stone-400"
                />
              </div>

              {productSuccessMsg && (
                <div className="md:col-span-2 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-center" id="add-prod-success">
                  {productSuccessMsg}
                </div>
              )}

              <div className="md:col-span-2 pt-4" id="add-product-submit">
                <button
                  id="btn-add-product-submit"
                  type="submit"
                  className="w-full md:w-auto bg-stone-900 hover:bg-stone-800 text-white font-semibold text-xs px-8 py-3.5 rounded-xl transition-all duration-300 shadow-sm hover:shadow"
                >
                  הוסף דגם מוצר לקטלוג הבוטיק
                </button>
              </div>
            </form>
          </div>
        )}

        {/* SCREEN 3: Received user orders processing */}
        {activeTab === 'orders-list' && (
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden" id="view-orders-list">
            <div className="p-5 border-b border-stone-100 bg-stone-50/50">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">יומן הזמנות לקוחות הממתינות לטיפול ומשלוח</h3>
            </div>

            {orders.length === 0 ? (
              <div className="p-12 text-center text-stone-400 space-y-2" id="orders-empty-state">
                <ShoppingBag className="w-12 h-12 text-stone-200 stroke-1 mx-auto" />
                <p className="font-semibold text-stone-850">אף הזמנה טרם התקבלה בקופה</p>
                <p className="text-xs">ההזמנות של הלקוחות יופיעו במקטע זה באופן מיידי עם תיאורי פריטי האופנה שלהם.</p>
              </div>
            ) : (
              <div className="divide-y divide-stone-200" id="orders-list-accordion">
                {orders.map((ord) => (
                  <div key={ord.id} className="p-6 hover:bg-stone-50/50 transition-colors" id={`order-card-${ord.id}`}>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs" id={`order-card-header-${ord.id}`}>
                      {/* Left: General Order Meta */}
                      <div className="space-y-1.5" id={`order-meta-info-${ord.id}`}>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-stone-900 font-mono">הזמנה #{ord.id}</span>
                          <span className="text-stone-400 font-sans">{ord.date}</span>
                        </div>
                        <div className="space-x-4 space-x-reverse text-stone-500" id={`order-customer-line-${ord.id}`}>
                          <span>לקוח: <strong>{ord.customerDetails.fullName}</strong></span>
                          <span>נייד: <strong>{ord.customerDetails.phone}</strong></span>
                          <span>אימייל: <strong>{ord.customerDetails.email}</strong></span>
                        </div>
                        <span className="text-stone-500 block">כתובת: <strong>{ord.customerDetails.address}, {ord.customerDetails.city}</strong></span>
                      </div>

                      {/* Right: Payment details, Status picker */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto md:justify-end" id={`order-actions-right-${ord.id}`}>
                        <div className="text-right font-sans" id={`order-totals-box-${ord.id}`}>
                          <span className="text-stone-400 text-[10px] uppercase block">סכום חיוב סופי</span>
                          <strong className="text-sm text-stone-900">₪{ord.total.toLocaleString()}</strong>
                        </div>

                        <div className="flex flex-col gap-1 w-full sm:w-auto" id={`order-status-block-${ord.id}`}>
                          <label className="text-[10px] text-stone-400 font-semibold">סטטוס טיפול ומשלוח:</label>
                          <select
                            id={`order-status-select-${ord.id}`}
                            value={ord.status}
                            onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value as Order['status'])}
                            className={`text-xs px-2.5 py-1.5 rounded-lg border font-semibold bg-white ${
                              ord.status === 'DELIVERED'
                                ? 'border-emerald-250 text-emerald-700 bg-emerald-50/55'
                                : ord.status === 'SHIPPED'
                                ? 'border-indigo-250 text-indigo-700 bg-indigo-50/55'
                                : ord.status === 'PREPARING'
                                ? 'border-amber-250 text-amber-700 bg-amber-50/55'
                                : 'border-stone-250 text-stone-600'
                            }`}
                          >
                            <option value="PENDING">חדשה לחלוטין</option>
                            <option value="PREPARING">בהכנה בסטודיו</option>
                            <option value="SHIPPED">נשלח עם שליח</option>
                            <option value="DELIVERED">נמסר ללקוח</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Order items itemized list */}
                    <div className="mt-4 bg-stone-50 p-4 rounded-xl border border-stone-150 space-y-2.5 text-xs" id={`order-items-${ord.id}`}>
                      <span className="text-[10px] text-stone-400 uppercase tracking-wider block">פירוט הפריטים בהזמנה זו:</span>
                      {ord.items.map((it, itemIdx) => (
                        <div key={itemIdx} className="flex justify-between items-center text-stone-850" id={`order-item-${ord.id}-${itemIdx}`}>
                          <div className="flex items-center gap-2">
                            <img
                              src={it.image}
                              alt={it.productName}
                              referrerPolicy="no-referrer"
                              className="w-8 h-8 object-cover rounded border border-stone-250"
                            />
                            <span>{it.productName}</span>
                            <span className="bg-white px-2 py-0.5 rounded text-[10px] text-stone-500 font-sans border border-stone-150">
                              מידה: {it.size} | צבע:{' '}
                              <span
                                className="inline-block w-2 h-2 rounded-full align-middle ml-1"
                                style={{ backgroundColor: it.color }}
                              />
                            </span>
                          </div>
                          <span className="font-sans font-medium">x{it.quantity} - ₪{(it.price * it.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
