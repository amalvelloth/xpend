import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Car, Film, Home, Utensils, Tag } from 'lucide-react';
import api from '../api/axios';
import BottomNav from '../components/BottomNav';
import AddTransactionModal from '../components/AddTransactionModal';
import RecentTransactions from '../components/RecentTransactions';
import TopHeader from '../components/TopHeader';

const CATEGORY_CARDS = [
  { title: 'Groceries', text: 'text-[#9768fe]', bg: 'bg-none', border: 'border-[#e5e7eb]', barBg: 'bg-[#9768fe]', icon: ShoppingCart },
  { title: 'Transport', text: 'text-[#219ffb]', bg: 'bg-none', border: 'border-[#e5e7eb]', barBg: 'bg-[#219ffb]', icon: Car },
  { title: 'Entertainment', text: 'text-[#01b84f]', bg: 'bg-none', border: 'border-[#e5e7eb]', barBg: 'bg-[#01b84f]', icon: Film },
  { title: 'Rent & Utilities', text: 'text-[#ff7303]', bg: 'bg-none', border: 'border-[#e5e7eb]', barBg: 'bg-[#ff7303]', icon: Home },
  { title: 'Food', text: 'text-[#f43f5e]', bg: 'bg-none', border: 'border-[#e5e7eb]', barBg: 'bg-[#f43f5e]', icon: Utensils },
  { title: 'Other', text: 'text-[#64748b]', bg: 'bg-none', border: 'border-[#e5e7eb]', barBg: 'bg-[#64748b]', icon: Tag },
];

export default function SpendAnalysis() {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [showModal, setShowModal] = useState(false);


  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const { data } = await api.get('/transactions');
        setTransactions(data);
      } catch (err) {
        console.error('Failed to fetch transactions:', err);
      }
    };
    fetchTransactions();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      setTransactions((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error('Failed to delete transaction:', err);
    }
  };

  const expenses = transactions.filter((t) => t.type === 'expense');
  const totalSpending = expenses.reduce((sum, t) => sum + t.amount, 0);

  const categoryTotals = CATEGORY_CARDS.map((cat) => ({
    ...cat,
    amount: expenses
      .filter((t) => t.category?.toLowerCase() === cat.title.toLowerCase())
      .reduce((sum, t) => sum + t.amount, 0),
  }));

  const cardsTotal = categoryTotals.reduce((sum, cat) => sum + cat.amount, 0);

  const formattedTransactions = transactions.map((t) => ({
    ...t,
    date: new Date(t.date || t.createdAt).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  }));

  return (
    <div className="h-dvh overflow-hidden flex flex-col bg-white text-[#111114]">
      <div className="w-full max-w-md mx-auto px-6 space-y-6 shrink-0">
        < TopHeader/>
        <h1 className="text-base font-semibold text-[#111114]">Spend analysis</h1>

        {/* Total Spending */}
        <div className="space-y-1">
          <p className="text-[13px] text-[#6b7280]">Total spending</p>
          <p className="text-[32px] font-bold tracking-tight text-[#111114]">
            <span className="text-lg font-medium mr-0.5">₹</span>
            {totalSpending.toLocaleString('en-IN', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>

        {cardsTotal > 0 && (
            <div className='flex w-full h-8 gap-1'>
                {categoryTotals
                .filter((cat) => cat.amount > 0)
                .map((cat) => (
                    <div
                    key={cat.title}
                    style={{ width: `${(cat.amount / cardsTotal) * 100}%` }}
                    className={`${cat.barBg} h-full rounded-sm transition-all duration-300`}
                    />
                ))}
            </div>
        )}

        {/* 2x2 Category Breakdown Grid */}
        <div id="category-grid" className="grid grid-cols-2 gap-3">
          {categoryTotals.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                type="button"
                key={cat.title}
                onClick={() => navigate(`/wallet/${encodeURIComponent(cat.title)}`)}
                className={`${cat.bg} ring-1 ring-inset ring-[#e5e7eb] rounded-2xl p-4 space-y-1.5 text-left cursor-pointer transition hover:opacity-90`}
              >
                <div className={`flex items-center gap-1.5 text-xs font-medium ${cat.text}`}>
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.title}</span>
                </div>
                <p className="text-lg font-semibold text-[#111114]">
                  ₹
                  {cat.amount.toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Reused RecentTransactions component */}
      <div className="w-full max-w-md mt-4 mx-auto flex-1 min-h-0 flex flex-col">
        <RecentTransactions
          transactions={formattedTransactions}
          stopAtId="category-grid"
          onDelete={handleDelete}
        />
      </div>

      <BottomNav active="analytics" onAdd={() => setShowModal(true)} />
      <AddTransactionModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onAdded={(newTx) => setTransactions([newTx, ...transactions])}
      />
    </div>
  );
}