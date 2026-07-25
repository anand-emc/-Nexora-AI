import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Plus,
  Trash2,
  DollarSign,
  User,
  ShoppingBag,
  CreditCard,
  CheckCircle2,
  Printer,
  Sparkles
} from 'lucide-react';

export const QuickBillingModal: React.FC = () => {
  const {
    isQuickBillingOpen,
    setIsQuickBillingOpen,
    customers,
    inventory,
    createSale,
    settings
  } = useApp();

  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [items, setItems] = useState<Array<{ productId: string; quantity: number; unitPrice: number }>>([
    { productId: inventory[0]?.id || '', quantity: 1, unitPrice: inventory[0]?.sellingPrice || 100 }
  ]);
  const [taxPct, setTaxPct] = useState(10);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'UPI' | 'Credit Card' | 'Bank Transfer' | 'Credit'>('Bank Transfer');
  const [isPaid, setIsPaid] = useState(true);
  const [createdInvoice, setCreatedInvoice] = useState<any | null>(null);

  if (!isQuickBillingOpen) return null;

  const handleAddItem = () => {
    const defaultProduct = inventory[0];
    if (defaultProduct) {
      setItems(prev => [...prev, { productId: defaultProduct.id, quantity: 1, unitPrice: defaultProduct.sellingPrice }]);
    }
  };

  const handleRemoveItem = (index: number) => {
    setItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleItemProductChange = (index: number, productId: string) => {
    const product = inventory.find(i => i.id === productId);
    if (product) {
      setItems(prev => prev.map((item, i) => i === index ? { ...item, productId, unitPrice: product.sellingPrice } : item));
    }
  };

  const handleItemQtyChange = (index: number, qty: number) => {
    setItems(prev => prev.map((item, i) => i === index ? { ...item, quantity: Math.max(1, qty) } : item));
  };

  // Calculations
  const subtotal = items.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);
  const taxAmount = (subtotal * taxPct) / 100;
  const totalAmount = Math.max(0, subtotal + taxAmount - discountAmount);

  const handleSubmitInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const customer = customers.find(c => c.id === selectedCustomerId);
    const saleItems = items.map(i => {
      const p = inventory.find(inv => inv.id === i.productId);
      return {
        productId: i.productId,
        productName: p?.name || 'Item',
        quantity: i.quantity,
        unitPrice: i.unitPrice,
        totalPrice: i.quantity * i.unitPrice
      };
    });

    const newSale = createSale({
      customerId: selectedCustomerId,
      customerName: customer?.name || 'Walk-in Customer',
      customerPhone: customer?.phone || '+1 (555) 000-0000',
      items: saleItems,
      subtotal,
      taxAmount,
      discountAmount,
      totalAmount,
      paymentMethod,
      status: isPaid ? 'Paid' : 'Pending'
    });

    setCreatedInvoice(newSale);
  };

  const handleClose = () => {
    setCreatedInvoice(null);
    setIsQuickBillingOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Quick Invoice & Billing</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Instantly bill customer & record POS transaction</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {createdInvoice ? (
          /* Invoice Success State */
          <div className="py-8 text-center space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400">
              <CheckCircle2 className="h-10 w-10 animate-bounce" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">Invoice Created Successfully!</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Invoice Number: <span className="font-bold text-indigo-600 dark:text-indigo-400">{createdInvoice.invoiceNo}</span></p>
              <p className="text-2xl font-black text-slate-900 dark:text-white mt-2">${createdInvoice.totalAmount.toLocaleString()}</p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80 dark:border-slate-800 dark:bg-slate-800/50 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Customer:</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{createdInvoice.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Status:</span>
                <span className={`font-bold ${createdInvoice.status === 'Paid' ? 'text-emerald-600' : 'text-amber-600'}`}>{createdInvoice.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Method:</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">{createdInvoice.paymentMethod}</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200"
              >
                <Printer className="h-4 w-4" />
                Print Receipt
              </button>
              <button
                onClick={handleClose}
                className="rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Billing Form */
          <form onSubmit={handleSubmitInvoice} className="mt-6 space-y-5">
            {/* Customer Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Select Customer
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  value={selectedCustomerId}
                  onChange={(e) => setSelectedCustomerId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs font-semibold text-slate-900 transition-all focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                >
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Line Items */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Invoice Line Items
                </label>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Product
                </button>
              </div>

              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <select
                      value={item.productId}
                      onChange={(e) => handleItemProductChange(idx, e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 bg-white p-2 text-xs font-medium text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                    >
                      {inventory.map(inv => (
                        <option key={inv.id} value={inv.id}>
                          {inv.name} (${inv.sellingPrice} - Stock: {inv.stock})
                        </option>
                      ))}
                    </select>

                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) => handleItemQtyChange(idx, Number(e.target.value))}
                      className="w-16 rounded-xl border border-slate-200 bg-white p-2 text-center text-xs font-bold text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                    />

                    <span className="w-20 text-right text-xs font-bold text-slate-900 dark:text-slate-100">
                      ${(item.quantity * item.unitPrice).toLocaleString()}
                    </span>

                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(idx)}
                        className="p-1.5 text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Calculations & Discounts */}
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Tax Rate (%)
                </label>
                <input
                  type="number"
                  value={taxPct}
                  onChange={(e) => setTaxPct(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Discount ($)
                </label>
                <input
                  type="number"
                  value={discountAmount}
                  onChange={(e) => setDiscountAmount(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            {/* Payment Method & Status */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="UPI">UPI / Digital Payment</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Cash">Cash</option>
                  <option value="Credit">Credit (Add to Ledger)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Payment Received?
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPaid(true)}
                    className={`flex-1 rounded-xl py-2 text-xs font-bold transition-all ${
                      isPaid ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Paid
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPaid(false)}
                    className={`flex-1 rounded-xl py-2 text-xs font-bold transition-all ${
                      !isPaid ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Pending
                  </button>
                </div>
              </div>
            </div>

            {/* Total Footer */}
            <div className="rounded-2xl bg-indigo-50/70 p-4 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 flex items-center justify-between">
              <div>
                <p className="text-xs text-indigo-700 dark:text-indigo-300 font-medium">Subtotal: ${subtotal.toLocaleString()} | Tax: ${taxAmount.toFixed(2)}</p>
                <p className="text-xs text-indigo-900 dark:text-indigo-100 font-bold mt-0.5">Total Payable</p>
              </div>
              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
                ${totalAmount.toLocaleString()}
              </span>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500"
            >
              <Sparkles className="h-4 w-4" />
              <span>Generate Invoice Now</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
