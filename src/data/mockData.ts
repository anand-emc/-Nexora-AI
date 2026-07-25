import { Customer, CreditLedgerItem, InventoryItem, SaleInvoice, BusinessSettings } from '../../types';

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Apex Digital Solutions',
    email: 'contact@apexdigital.com',
    phone: '+1 (555) 234-5678',
    address: '104 Innovation Way, Tech District, Suite 400',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    totalPurchase: 45200,
    totalPaid: 38400,
    outstandingAmount: 6800,
    creditLimit: 50000,
    creditScore: 780,
    creditGrade: 'A+',
    lastOrderDate: '2026-07-22',
    purchaseHistory: [
      { id: 'inv-101', invoiceNo: 'NEX-8821', date: '2026-07-22', amount: 3200, status: 'Pending' },
      { id: 'inv-095', invoiceNo: 'NEX-8710', date: '2026-07-10', amount: 3600, status: 'Pending' },
      { id: 'inv-082', invoiceNo: 'NEX-8500', date: '2026-06-28', amount: 12000, status: 'Paid' },
    ],
    paymentTimeline: [
      { date: '2026-07-22', event: 'Invoice NEX-8821 Issued', amount: 3200, type: 'invoice' },
      { date: '2026-07-15', event: 'Payment Received via Wire Transfer', amount: 5000, type: 'payment' },
      { date: '2026-07-10', event: 'Invoice NEX-8710 Issued', amount: 3600, type: 'invoice' },
    ]
  },
  {
    id: 'cust-2',
    name: 'Vanguard Retail Enterprises',
    email: 'finance@vanguardretail.com',
    phone: '+1 (555) 987-6543',
    address: '88 Commerce Blvd, Central City',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    totalPurchase: 89000,
    totalPaid: 85000,
    outstandingAmount: 4000,
    creditLimit: 100000,
    creditScore: 820,
    creditGrade: 'A+',
    lastOrderDate: '2026-07-24',
    purchaseHistory: [
      { id: 'inv-104', invoiceNo: 'NEX-8850', date: '2026-07-24', amount: 4000, status: 'Pending' },
      { id: 'inv-089', invoiceNo: 'NEX-8600', date: '2026-07-02', amount: 15000, status: 'Paid' },
    ],
    paymentTimeline: [
      { date: '2026-07-24', event: 'Invoice NEX-8850 Issued', amount: 4000, type: 'invoice' },
      { date: '2026-07-05', event: 'Payment Received via Bank Transfer', amount: 15000, type: 'payment' },
    ]
  },
  {
    id: 'cust-3',
    name: 'Luminary Design Studio',
    email: 'hello@luminarydesign.io',
    phone: '+1 (555) 456-7890',
    address: '42 Creative Lane, Loft 2B',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    totalPurchase: 28400,
    totalPaid: 26800,
    outstandingAmount: 1600,
    creditLimit: 30000,
    creditScore: 710,
    creditGrade: 'A',
    lastOrderDate: '2026-07-18',
    purchaseHistory: [
      { id: 'inv-099', invoiceNo: 'NEX-8800', date: '2026-07-18', amount: 1600, status: 'Pending' },
    ],
    paymentTimeline: [
      { date: '2026-07-18', event: 'Invoice NEX-8800 Issued', amount: 1600, type: 'invoice' },
    ]
  },
  {
    id: 'cust-4',
    name: 'Starlight Logistics Corp',
    email: 'billing@starlightlogistics.com',
    phone: '+1 (555) 321-7654',
    address: '15 Harbor View Rd, Port Plaza',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    totalPurchase: 18500,
    totalPaid: 12000,
    outstandingAmount: 6500,
    creditLimit: 20000,
    creditScore: 590,
    creditGrade: 'C',
    lastOrderDate: '2026-06-15',
    purchaseHistory: [
      { id: 'inv-075', invoiceNo: 'NEX-8410', date: '2026-06-15', amount: 6500, status: 'Pending' },
    ],
    paymentTimeline: [
      { date: '2026-06-15', event: 'Invoice NEX-8410 Issued', amount: 6500, type: 'invoice' },
    ]
  }
];

export const INITIAL_LEDGER: CreditLedgerItem[] = [
  {
    id: 'ledg-1',
    customerId: 'cust-1',
    customerName: 'Apex Digital Solutions',
    customerPhone: '+1 (555) 234-5678',
    invoiceNo: 'NEX-8821',
    dueAmount: 3200,
    paidAmount: 0,
    pendingAmount: 3200,
    dueDate: '2026-08-05',
    issueDate: '2026-07-22',
    aiRiskLevel: 'Low',
    aiRiskScore: 12,
    lastReminderSent: '2026-07-23',
    paymentHistory: []
  },
  {
    id: 'ledg-2',
    customerId: 'cust-1',
    customerName: 'Apex Digital Solutions',
    customerPhone: '+1 (555) 234-5678',
    invoiceNo: 'NEX-8710',
    dueAmount: 3600,
    paidAmount: 0,
    pendingAmount: 3600,
    dueDate: '2026-07-20',
    issueDate: '2026-07-10',
    aiRiskLevel: 'Medium',
    aiRiskScore: 48,
    lastReminderSent: '2026-07-21',
    paymentHistory: []
  },
  {
    id: 'ledg-3',
    customerId: 'cust-2',
    customerName: 'Vanguard Retail Enterprises',
    customerPhone: '+1 (555) 987-6543',
    invoiceNo: 'NEX-8850',
    dueAmount: 4000,
    paidAmount: 0,
    pendingAmount: 4000,
    dueDate: '2026-08-10',
    issueDate: '2026-07-24',
    aiRiskLevel: 'Low',
    aiRiskScore: 5,
    paymentHistory: []
  },
  {
    id: 'ledg-4',
    customerId: 'cust-4',
    customerName: 'Starlight Logistics Corp',
    customerPhone: '+1 (555) 321-7654',
    invoiceNo: 'NEX-8410',
    dueAmount: 6500,
    paidAmount: 0,
    pendingAmount: 6500,
    dueDate: '2026-07-01',
    issueDate: '2026-06-15',
    aiRiskLevel: 'High',
    aiRiskScore: 88,
    lastReminderSent: '2026-07-18',
    paymentHistory: []
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'prod-1',
    name: 'Nexora Edge AI Gateway Pro',
    sku: 'NEX-AI-GW01',
    barcode: '8901234567890',
    category: 'Electronics & Hardware',
    stock: 14,
    minStockLevel: 20,
    purchasePrice: 220,
    sellingPrice: 380,
    profitMarginPct: 42.1,
    supplier: 'Quantum Silicon Inc.',
    expiryDate: 'N/A',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=200',
    aiReorderSuggestion: 30,
    unit: 'pcs'
  },
  {
    id: 'prod-2',
    name: 'Smart Business Terminal X1',
    sku: 'NEX-TRM-X1',
    barcode: '8901234567891',
    category: 'POS Devices',
    stock: 8,
    minStockLevel: 15,
    purchasePrice: 150,
    sellingPrice: 290,
    profitMarginPct: 48.2,
    supplier: 'OmniTerminal Corp',
    expiryDate: 'N/A',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0a67d264426d?auto=format&fit=crop&q=80&w=200',
    aiReorderSuggestion: 25,
    unit: 'pcs'
  },
  {
    id: 'prod-3',
    name: 'Wireless Thermal Receipt Printer',
    sku: 'NEX-PRN-W1',
    barcode: '8901234567892',
    category: 'Peripherals',
    stock: 45,
    minStockLevel: 10,
    purchasePrice: 45,
    sellingPrice: 95,
    profitMarginPct: 52.6,
    supplier: 'PrintTech Global',
    expiryDate: 'N/A',
    imageUrl: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=200',
    aiReorderSuggestion: 0,
    unit: 'pcs'
  },
  {
    id: 'prod-4',
    name: 'Nexora AI Smart Hub Sensor Pack',
    sku: 'NEX-SNS-PK',
    barcode: '8901234567893',
    category: 'Electronics & Hardware',
    stock: 5,
    minStockLevel: 12,
    purchasePrice: 80,
    sellingPrice: 160,
    profitMarginPct: 50.0,
    supplier: 'Quantum Silicon Inc.',
    expiryDate: 'N/A',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=200',
    aiReorderSuggestion: 20,
    unit: 'sets'
  },
  {
    id: 'prod-5',
    name: 'Heavy Duty Metal Cash Drawer',
    sku: 'NEX-CSH-D1',
    barcode: '8901234567894',
    category: 'POS Accessories',
    stock: 28,
    minStockLevel: 8,
    purchasePrice: 35,
    sellingPrice: 75,
    profitMarginPct: 53.3,
    supplier: 'OmniTerminal Corp',
    expiryDate: 'N/A',
    imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=200',
    aiReorderSuggestion: 0,
    unit: 'pcs'
  }
];

export const INITIAL_SALES: SaleInvoice[] = [
  {
    id: 'sale-1',
    invoiceNo: 'NEX-8850',
    customerId: 'cust-2',
    customerName: 'Vanguard Retail Enterprises',
    customerPhone: '+1 (555) 987-6543',
    date: '2026-07-24',
    items: [
      { productId: 'prod-1', productName: 'Nexora Edge AI Gateway Pro', quantity: 10, unitPrice: 380, totalPrice: 3800 },
      { productId: 'prod-3', productName: 'Wireless Thermal Receipt Printer', quantity: 2, unitPrice: 95, totalPrice: 190 }
    ],
    subtotal: 3990,
    taxAmount: 399,
    discountAmount: 389,
    totalAmount: 4000,
    paymentMethod: 'Bank Transfer',
    status: 'Pending'
  },
  {
    id: 'sale-2',
    invoiceNo: 'NEX-8842',
    customerId: 'cust-3',
    customerName: 'Luminary Design Studio',
    customerPhone: '+1 (555) 456-7890',
    date: '2026-07-24',
    items: [
      { productId: 'prod-2', productName: 'Smart Business Terminal X1', quantity: 2, unitPrice: 290, totalPrice: 580 }
    ],
    subtotal: 580,
    taxAmount: 58,
    discountAmount: 0,
    totalAmount: 638,
    paymentMethod: 'UPI',
    status: 'Paid'
  },
  {
    id: 'sale-3',
    invoiceNo: 'NEX-8821',
    customerId: 'cust-1',
    customerName: 'Apex Digital Solutions',
    customerPhone: '+1 (555) 234-5678',
    date: '2026-07-22',
    items: [
      { productId: 'prod-1', productName: 'Nexora Edge AI Gateway Pro', quantity: 8, unitPrice: 380, totalPrice: 3040 }
    ],
    subtotal: 3040,
    taxAmount: 304,
    discountAmount: 144,
    totalAmount: 3200,
    paymentMethod: 'Credit',
    status: 'Pending'
  }
];

export const INITIAL_SETTINGS: BusinessSettings = {
  businessName: 'Nexora AI Enterprise Solutions',
  ownerName: 'Alex Mercer',
  email: 'alex@nexora.ai',
  phone: '+1 (800) 555-NEXORA',
  address: '77 Silicon Valley Blvd, Suite 1000, San Francisco, CA',
  gstin: 'US99283719283-A1',
  currency: 'USD',
  language: 'English',
  darkMode: false,
  emailNotifications: true,
  whatsappNotifications: true,
  lowStockAlerts: true,
  twoFactorAuth: true
};
