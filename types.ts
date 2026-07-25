export type PageView = 
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'reset-password'
  | 'dashboard'
  | 'customers'
  | 'ledger'
  | 'inventory'
  | 'sales'
  | 'copilot'
  | 'reports'
  | 'settings';

export interface User {
  id: string;
  name: string;
  email: string;
  businessName: string;
  businessType: string;
  role: 'Owner' | 'Manager' | 'Accountant' | 'Cashier';
  avatar?: string;
  phone?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  photoUrl: string;
  totalPurchase: number;
  totalPaid: number;
  outstandingAmount: number;
  creditLimit: number;
  creditScore: number; // 300 - 850
  creditGrade: 'A+' | 'A' | 'B' | 'C' | 'D';
  lastOrderDate: string;
  purchaseHistory: {
    id: string;
    invoiceNo: string;
    date: string;
    amount: number;
    status: 'Paid' | 'Partial' | 'Pending';
  }[];
  paymentTimeline: {
    date: string;
    event: string;
    amount: number;
    type: 'invoice' | 'payment';
  }[];
}

export interface CreditLedgerItem {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  invoiceNo: string;
  dueAmount: number;
  paidAmount: number;
  pendingAmount: number;
  dueDate: string;
  issueDate: string;
  aiRiskLevel: 'Low' | 'Medium' | 'High';
  aiRiskScore: number; // 0-100%
  lastReminderSent?: string;
  paymentHistory: {
    date: string;
    amount: number;
    method: string;
  }[];
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  stock: number;
  minStockLevel: number;
  purchasePrice: number;
  sellingPrice: number;
  profitMarginPct: number;
  supplier: string;
  expiryDate: string;
  imageUrl: string;
  aiReorderSuggestion: number; // Suggested quantity to order
  unit: string;
}

export interface SaleInvoiceItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface SaleInvoice {
  id: string;
  invoiceNo: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  date: string;
  items: SaleInvoiceItem[];
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  paymentMethod: 'Cash' | 'UPI' | 'Credit Card' | 'Bank Transfer' | 'Credit';
  status: 'Paid' | 'Pending' | 'Partially Paid';
}

export interface CopilotMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  type?: 'text' | 'chart' | 'purchase_order' | 'customer_list' | 'recommendation';
  data?: any;
}

export interface BusinessSettings {
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  address: string;
  gstin: string;
  currency: string;
  language: string;
  darkMode: boolean;
  emailNotifications: boolean;
  whatsappNotifications: boolean;
  lowStockAlerts: boolean;
  twoFactorAuth: boolean;
}
