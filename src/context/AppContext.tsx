import React, { createContext, useContext, useState, useEffect } from 'react';
import { Customer, CreditLedgerItem, InventoryItem, SaleInvoice, BusinessSettings } from '../../types';
import { INITIAL_CUSTOMERS, INITIAL_LEDGER, INITIAL_INVENTORY, INITIAL_SALES, INITIAL_SETTINGS } from '../data/mockData';

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'warning' | 'info' | 'success';
  read: boolean;
}

interface AppContextType {
  customers: Customer[];
  ledger: CreditLedgerItem[];
  inventory: InventoryItem[];
  sales: SaleInvoice[];
  settings: BusinessSettings;
  notifications: Notification[];
  unreadNotificationCount: number;
  markNotificationAsRead: (id: string) => void;
  clearNotifications: () => void;
  
  // Customer Actions
  addCustomer: (customer: Omit<Customer, 'id' | 'purchaseHistory' | 'paymentTimeline'>) => void;
  updateCustomer: (customer: Customer) => void;
  deleteCustomer: (id: string) => void;

  // Inventory Actions
  addInventoryItem: (item: Omit<InventoryItem, 'id' | 'profitMarginPct'>) => void;
  updateInventoryItem: (item: InventoryItem) => void;
  deleteInventoryItem: (id: string) => void;
  updateStock: (id: string, newStock: number) => void;

  // Sales Actions
  createSale: (saleData: Omit<SaleInvoice, 'id' | 'invoiceNo' | 'date'>) => SaleInvoice;

  // Ledger / Reminder Actions
  recordLedgerPayment: (ledgerId: string, amount: number, method: string) => void;
  sendPaymentReminder: (ledgerId: string, type: 'email' | 'whatsapp') => { success: boolean; message: string; whatsappUrl?: string };

  // Settings Action
  updateSettings: (newSettings: Partial<BusinessSettings>) => void;

  // Modals & Search
  isQuickBillingOpen: boolean;
  setIsQuickBillingOpen: (open: boolean) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('nexora_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [ledger, setLedger] = useState<CreditLedgerItem[]>(() => {
    const saved = localStorage.getItem('nexora_ledger');
    return saved ? JSON.parse(saved) : INITIAL_LEDGER;
  });

  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('nexora_inventory');
    return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
  });

  const [sales, setSales] = useState<SaleInvoice[]>(() => {
    const saved = localStorage.getItem('nexora_sales');
    return saved ? JSON.parse(saved) : INITIAL_SALES;
  });

  const [settings, setSettings] = useState<BusinessSettings>(() => {
    const saved = localStorage.getItem('nexora_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 'notif-1',
      title: 'Low Stock Alert',
      message: '4 items in your inventory are below minimum stock threshold.',
      time: '10 mins ago',
      type: 'warning',
      read: false
    },
    {
      id: 'notif-2',
      title: 'Overdue Collection',
      message: 'Starlight Logistics Corp has an invoice NEX-8410 overdue by 24 days.',
      time: '1 hour ago',
      type: 'warning',
      read: false
    },
    {
      id: 'notif-3',
      title: 'New Payment Received',
      message: 'Luminary Design Studio paid $638 via UPI for Invoice NEX-8842.',
      time: '3 hours ago',
      type: 'success',
      read: true
    }
  ]);

  const [isQuickBillingOpen, setIsQuickBillingOpen] = useState(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('nexora_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('nexora_ledger', JSON.stringify(ledger));
  }, [ledger]);

  useEffect(() => {
    localStorage.setItem('nexora_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('nexora_sales', JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem('nexora_settings', JSON.stringify(settings));
  }, [settings]);

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearNotifications = () => setNotifications([]);

  // Customer Actions
  const addCustomer = (data: Omit<Customer, 'id' | 'purchaseHistory' | 'paymentTimeline'>) => {
    const newCustomer: Customer = {
      ...data,
      id: `cust-${Date.now()}`,
      purchaseHistory: [],
      paymentTimeline: [
        { date: new Date().toISOString().split('T')[0], event: 'Customer Profile Created', amount: 0, type: 'payment' }
      ]
    };
    setCustomers(prev => [newCustomer, ...prev]);
  };

  const updateCustomer = (updated: Customer) => {
    setCustomers(prev => prev.map(c => c.id === updated.id ? updated : c));
  };

  const deleteCustomer = (id: string) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
  };

  // Inventory Actions
  const addInventoryItem = (itemData: Omit<InventoryItem, 'id' | 'profitMarginPct'>) => {
    const profitMarginPct = Number((((itemData.sellingPrice - itemData.purchasePrice) / itemData.sellingPrice) * 100).toFixed(1));
    const newItem: InventoryItem = {
      ...itemData,
      id: `prod-${Date.now()}`,
      profitMarginPct
    };
    setInventory(prev => [newItem, ...prev]);
  };

  const updateInventoryItem = (item: InventoryItem) => {
    const profitMarginPct = Number((((item.sellingPrice - item.purchasePrice) / item.sellingPrice) * 100).toFixed(1));
    const updated = { ...item, profitMarginPct };
    setInventory(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const deleteInventoryItem = (id: string) => {
    setInventory(prev => prev.filter(p => p.id !== id));
  };

  const updateStock = (id: string, newStock: number) => {
    setInventory(prev => prev.map(item => item.id === id ? { ...item, stock: Math.max(0, newStock) } : item));
  };

  // Sales Actions
  const createSale = (saleData: Omit<SaleInvoice, 'id' | 'invoiceNo' | 'date'>) => {
    const invoiceNo = `NEX-${Math.floor(8000 + Math.random() * 1000)}`;
    const date = new Date().toISOString().split('T')[0];
    const newSale: SaleInvoice = {
      ...saleData,
      id: `sale-${Date.now()}`,
      invoiceNo,
      date
    };

    setSales(prev => [newSale, ...prev]);

    // Deduct stock from inventory
    saleData.items.forEach(saleItem => {
      setInventory(prev => prev.map(invItem => {
        if (invItem.id === saleItem.productId) {
          return { ...invItem, stock: Math.max(0, invItem.stock - saleItem.quantity) };
        }
        return invItem;
      }));
    });

    // Update customer stats & ledger if credit/pending
    if (saleData.customerId) {
      setCustomers(prev => prev.map(cust => {
        if (cust.id === saleData.customerId) {
          const isPending = saleData.status !== 'Paid';
          const newOutstanding = isPending ? cust.outstandingAmount + saleData.totalAmount : cust.outstandingAmount;
          const newTotalPaid = !isPending ? cust.totalPaid + saleData.totalAmount : cust.totalPaid;
          return {
            ...cust,
            totalPurchase: cust.totalPurchase + saleData.totalAmount,
            totalPaid: newTotalPaid,
            outstandingAmount: newOutstanding,
            lastOrderDate: date,
            purchaseHistory: [
              { id: newSale.id, invoiceNo, date, amount: saleData.totalAmount, status: saleData.status },
              ...cust.purchaseHistory
            ],
            paymentTimeline: [
              { date, event: `Invoice ${invoiceNo} Generated`, amount: saleData.totalAmount, type: 'invoice' },
              ...cust.paymentTimeline
            ]
          };
        }
        return cust;
      }));

      if (saleData.status !== 'Paid') {
        const dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        const newLedgerItem: CreditLedgerItem = {
          id: `ledg-${Date.now()}`,
          customerId: saleData.customerId,
          customerName: saleData.customerName,
          customerPhone: saleData.customerPhone,
          invoiceNo,
          dueAmount: saleData.totalAmount,
          paidAmount: 0,
          pendingAmount: saleData.totalAmount,
          dueDate,
          issueDate: date,
          aiRiskLevel: 'Low',
          aiRiskScore: 15,
          paymentHistory: []
        };
        setLedger(prev => [newLedgerItem, ...prev]);
      }
    }

    return newSale;
  };

  // Ledger Payment
  const recordLedgerPayment = (ledgerId: string, amount: number, method: string) => {
    const today = new Date().toISOString().split('T')[0];
    setLedger(prev => prev.map(item => {
      if (item.id === ledgerId) {
        const newPaid = item.paidAmount + amount;
        const newPending = Math.max(0, item.dueAmount - newPaid);
        return {
          ...item,
          paidAmount: newPaid,
          pendingAmount: newPending,
          paymentHistory: [...item.paymentHistory, { date: today, amount, method }]
        };
      }
      return item;
    }));
  };

  // Reminders
  const sendPaymentReminder = (ledgerId: string, type: 'email' | 'whatsapp') => {
    const item = ledger.find(l => l.id === ledgerId);
    if (!item) return { success: false, message: 'Ledger item not found' };

    const today = new Date().toISOString().split('T')[0];
    setLedger(prev => prev.map(l => l.id === ledgerId ? { ...l, lastReminderSent: today } : l));

    if (type === 'whatsapp') {
      const cleanPhone = item.customerPhone.replace(/[^0-9]/g, '');
      const msg = encodeURIComponent(
        `Hello ${item.customerName}, this is a gentle reminder from ${settings.businessName} regarding Invoice ${item.invoiceNo}. Outstanding balance: $${item.pendingAmount.toLocaleString()}. Due Date: ${item.dueDate}. Thank you!`
      );
      const whatsappUrl = `https://wa.me/${cleanPhone || '15552345678'}?text=${msg}`;
      return { success: true, message: 'WhatsApp message pre-formatted!', whatsappUrl };
    }

    return { success: true, message: `Email & SMS payment reminder sent to ${item.customerName}!` };
  };

  const updateSettings = (newSettings: Partial<BusinessSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <AppContext.Provider
      value={{
        customers,
        ledger,
        inventory,
        sales,
        settings,
        notifications,
        unreadNotificationCount,
        markNotificationAsRead,
        clearNotifications,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        addInventoryItem,
        updateInventoryItem,
        deleteInventoryItem,
        updateStock,
        createSale,
        recordLedgerPayment,
        sendPaymentReminder,
        updateSettings,
        isQuickBillingOpen,
        setIsQuickBillingOpen,
        globalSearchQuery,
        setGlobalSearchQuery,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
