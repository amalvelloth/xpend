import { useEffect, useRef, useState } from 'react';
import { ShoppingCart, Car, Film, Home, Utensils, Tag } from 'lucide-react';
import api from '../api/axios';
import TopHeader from '../components/TopHeader';
import BalanceSection from '../components/BalanceSection';
import QuickActions from '../components/QuickActions';
import RecentTransactions from '../components/RecentTransactions';
import BottomNav from '../components/BottomNav';
import AddTransactionModal from '../components/AddTransactionModal';
import { useNavigate } from 'react-router-dom';


const CATEGORY_CONFIG = [
  { title: 'Groceries', bg: 'bg-[#9768fe]', lip: 'bg-[#7a46eb]', icon: ShoppingCart },
  { title: 'Transport', bg: 'bg-[#219ffb]', lip: 'bg-[#1084df]', icon: Car },
  { title: 'Entertainment', bg: 'bg-[#01b84f]', lip: 'bg-[#00943e]', icon: Film },
  { title: 'Rent & Utilities', bg: 'bg-[#ff7303]', lip: 'bg-[#d95f00]', icon: Home },
  { title: 'Food', bg: 'bg-[#f43f5e]', lip: 'bg-[#e11d48]', icon: Utensils },
  { title: 'Other', bg: 'bg-[#64748b]', lip: 'bg-[#475569]', icon: Tag },
];

export default function Dashboard() {



  const navigate = useNavigate();

  const QuickActionsRef = useRef(null)
  const [quickActionsHeight, setQuickActionsHeight] = useState(120);



  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    if (QuickActionsRef.current) {
      setQuickActionsHeight(QuickActionsRef.current.offsetHeight);
    }
  }, [transactions.length]);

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

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const formattedTransactions = transactions.map((t) => ({
    ...t,
    date: new Date(t.date || t.createdAt).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  }));

  const categoryCards = CATEGORY_CONFIG.map((cat) => {
    const total = transactions
      .filter(
        (t) =>
          t.type === 'expense' &&
          t.category?.toLowerCase() === cat.title.toLowerCase()
      )
      .reduce((sum, t) => sum + t.amount, 0);

    return { ...cat, amount: total };
  }).filter((cat) => cat.amount > 0);

  const [showModal, setShowModal] = useState(false);



  return (
    <div className="h-dvh overflow-hidden bg-white text-[#111114]">
      <div className="max-w-md mx-auto h-full flex flex-col">
        <div className="bg-gradient-to-b from-purple-100 via-purple-50 to-white">
          <div className="px-6 shrink-0">
            <TopHeader />
            <BalanceSection balance={balance} />
          </div>

          <div ref={QuickActionsRef} className="relative z-0 shrink-0">
            <QuickActions
              categories={categoryCards}
              onSelectCategory={(cat) =>
                navigate(`/wallet/${encodeURIComponent(cat)}`)
              }
            />
          </div>
        </div>

        <RecentTransactions
          transactions={formattedTransactions}
          maxDrag={quickActionsHeight}
          onDelete={handleDelete}
        />
      </div>

      <BottomNav active="home" onAdd={() => setShowModal(true)} />
      <AddTransactionModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onAdded={(newTx) => setTransactions([newTx, ...transactions])}
      />
    </div>
  );
}