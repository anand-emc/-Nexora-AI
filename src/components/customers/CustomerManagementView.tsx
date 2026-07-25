import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Customer } from '../../../types';
import {
  Users,
  Search,
  Plus,
  Filter,
  ArrowUpDown,
  Phone,
  Mail,
  MapPin,
  DollarSign,
  ShieldAlert,
  History,
  Edit,
  Trash2,
  X,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  UserPlus,
  CreditCard
} from 'lucide-react';

export const CustomerManagementView: React.FC = () => {
  const {
    customers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    globalSearchQuery
  } = useApp();

  const [search, setSearch] = useState(globalSearchQuery || '');
  const [filterGrade, setFilterGrade] = useState<string>('all');
  const [filterOutstanding, setFilterOutstanding] = useState<boolean>(false);

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [selectedTimelineCustomer, setSelectedTimelineCustomer] = useState<Customer | null>(null);
  const [deletingCustomerId, setDeletingCustomerId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    totalPurchase: 0,
    totalPaid: 0,
    outstandingAmount: 0,
    creditLimit: 25000,
    creditScore: 750,
    creditGrade: 'A' as Customer['creditGrade'],
    lastOrderDate: new Date().toISOString().split('T')[0]
  });

  // Filtered customers
  const filteredCustomers = customers.filter(c => {
    const query = search.toLowerCase();
    const matchesSearch = c.name.toLowerCase().includes(query) ||
                          c.email.toLowerCase().includes(query) ||
                          c.phone.includes(query);
    const matchesGrade = filterGrade === 'all' || c.creditGrade === filterGrade;
    const matchesOutstanding = !filterOutstanding || c.outstandingAmount > 0;
    return matchesSearch && matchesGrade && matchesOutstanding;
  });

  const handleOpenAdd = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      totalPurchase: 0,
      totalPaid: 0,
      outstandingAmount: 0,
      creditLimit: 25000,
      creditScore: 750,
      creditGrade: 'A',
      lastOrderDate: new Date().toISOString().split('T')[0]
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      photoUrl: customer.photoUrl,
      totalPurchase: customer.totalPurchase,
      totalPaid: customer.totalPaid,
      outstandingAmount: customer.outstandingAmount,
      creditLimit: customer.creditLimit,
      creditScore: customer.creditScore,
      creditGrade: customer.creditGrade,
      lastOrderDate: customer.lastOrderDate
    });
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCustomer) {
      updateCustomer({
        ...editingCustomer,
        ...formData
      });
      setEditingCustomer(null);
    } else {
      addCustomer(formData);
      setIsAddModalOpen(false);
    }
  };

  const getCreditScoreBadge = (score: number, grade: string) => {
    if (score >= 750) {
      return (
        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300/50">
          Grade {grade} ({score})
        </span>
      );
    }
    if (score >= 650) {
      return (
        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300/50">
          Grade {grade} ({score})
        </span>
      );
    }
    return (
      <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-300/50">
        Grade {grade} ({score}) High Risk
      </span>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Title */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            Customer Management
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Track customer contact details, credit limits, payment timelines, and outstanding balances.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          id="btn-add-customer"
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-500 active:scale-95"
        >
          <UserPlus className="h-4 w-4" />
          <span>Add New Customer</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by customer name, phone, email..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          {/* Grade filter */}
          <div className="flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-slate-400" />
            <select
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white p-2 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="all">All Risk Grades</option>
              <option value="A+">Grade A+ (Lowest Risk)</option>
              <option value="A">Grade A</option>
              <option value="B">Grade B</option>
              <option value="C">Grade C (High Risk)</option>
            </select>
          </div>

          {/* Outstanding Checkbox filter */}
          <label className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={filterOutstanding}
              onChange={(e) => setFilterOutstanding(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span>With Outstanding Balance Only</span>
          </label>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block rounded-3xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400 font-bold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="p-4">Customer Details</th>
                <th className="p-4">Total Purchases</th>
                <th className="p-4">Total Paid</th>
                <th className="p-4">Outstanding</th>
                <th className="p-4">Credit Limit</th>
                <th className="p-4">Credit Score & Risk</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium text-slate-800 dark:text-slate-200">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No customers found matching your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((cust) => (
                  <tr key={cust.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={cust.photoUrl}
                          alt={cust.name}
                          className="h-10 w-10 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white text-sm">{cust.name}</p>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {cust.phone}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {cust.address.split(',')[0]}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 font-bold">${cust.totalPurchase.toLocaleString()}</td>
                    <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">${cust.totalPaid.toLocaleString()}</td>
                    <td className="p-4 font-bold text-rose-600 dark:text-rose-400">
                      ${cust.outstandingAmount.toLocaleString()}
                    </td>
                    <td className="p-4 font-semibold text-slate-500">${cust.creditLimit.toLocaleString()}</td>

                    <td className="p-4">{getCreditScoreBadge(cust.creditScore, cust.creditGrade)}</td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setSelectedTimelineCustomer(cust)}
                          className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/50"
                          title="View Payment Timeline"
                        >
                          <History className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(cust)}
                          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                          title="Edit Customer"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeletingCustomerId(cust.id)}
                          className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/50"
                          title="Delete Customer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards View */}
      <div className="block md:hidden space-y-4">
        {filteredCustomers.map((cust) => (
          <div key={cust.id} className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <div className="flex items-center gap-3">
              <img src={cust.photoUrl} alt={cust.name} className="h-12 w-12 rounded-full object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-900 dark:text-white text-sm truncate">{cust.name}</p>
                <p className="text-xs text-slate-500">{cust.phone}</p>
              </div>
              <div>{getCreditScoreBadge(cust.creditScore, cust.creditGrade)}</div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs border-t border-b border-slate-100 py-2.5 dark:border-slate-800">
              <div>
                <span className="text-slate-400 block">Outstanding</span>
                <span className="font-bold text-rose-600">${cust.outstandingAmount.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Total Purchases</span>
                <span className="font-bold text-slate-900 dark:text-white">${cust.totalPurchase.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                onClick={() => setSelectedTimelineCustomer(cust)}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1"
              >
                <History className="h-3.5 w-3.5" /> Timeline
              </button>
              <div className="flex items-center gap-2">
                <button onClick={() => handleOpenEdit(cust)} className="p-1.5 text-slate-500">
                  <Edit className="h-4 w-4" />
                </button>
                <button onClick={() => setDeletingCustomerId(cust.id)} className="p-1.5 text-rose-500">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Add or Edit Customer */}
      {(isAddModalOpen || editingCustomer) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingCustomer ? 'Edit Customer Details' : 'Add New Customer Profile'}
              </h3>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingCustomer(null);
                }}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Customer / Business Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Acme Tech Solutions"
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-medium text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-medium text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="billing@acme.com"
                    className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-medium text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Business Address
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="100 Enterprise Way, Suite 400"
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-medium text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Credit Limit ($)
                  </label>
                  <input
                    type="number"
                    value={formData.creditLimit}
                    onChange={(e) => setFormData({ ...formData, creditLimit: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-medium text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Credit Grade Risk
                  </label>
                  <select
                    value={formData.creditGrade}
                    onChange={(e) => setFormData({ ...formData, creditGrade: e.target.value as any })}
                    className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-medium text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option value="A+">Grade A+ (Lowest Risk)</option>
                    <option value="A">Grade A</option>
                    <option value="B">Grade B</option>
                    <option value="C">Grade C (High Risk)</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingCustomer(null);
                  }}
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 dark:border-slate-800 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-600/25 hover:bg-indigo-500"
                >
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Payment Timeline View */}
      {selectedTimelineCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <img
                  src={selectedTimelineCustomer.photoUrl}
                  alt={selectedTimelineCustomer.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {selectedTimelineCustomer.name}
                  </h3>
                  <p className="text-xs text-slate-500">Payment & Transaction History Timeline</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTimelineCustomer(null)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-4 max-h-80 overflow-y-auto pr-1">
              {selectedTimelineCustomer.paymentTimeline.map((item, idx) => (
                <div key={idx} className="relative pl-6 border-l-2 border-indigo-500/30 pb-3">
                  <div className="absolute -left-1.5 top-0 h-3 w-3 rounded-full bg-indigo-600" />
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{item.event}</p>
                  <p className="text-[11px] text-slate-500">{item.date} {item.amount > 0 && `• $${item.amount.toLocaleString()}`}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedTimelineCustomer(null)}
              className="mt-6 w-full rounded-xl bg-slate-100 py-2.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Close Timeline
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingCustomerId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 text-center">
            <AlertTriangle className="mx-auto h-12 w-12 text-rose-500 mb-3" />
            <h4 className="text-base font-bold text-slate-900 dark:text-white">Delete Customer Profile?</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">This action cannot be undone.</p>
            <div className="mt-5 flex gap-2">
              <button
                onClick={() => setDeletingCustomerId(null)}
                className="flex-1 rounded-xl border border-slate-200 py-2 text-xs font-bold text-slate-700 dark:border-slate-800 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteCustomer(deletingCustomerId);
                  setDeletingCustomerId(null);
                }}
                className="flex-1 rounded-xl bg-rose-600 py-2 text-xs font-bold text-white shadow-md shadow-rose-600/25 hover:bg-rose-500"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
