import { useEffect, useState } from 'react';
import api from '../api/axios';
import TopHeader from '../components/TopHeader';
import BalanceSection from '../components/BalanceSection';
import QuickActions from '../components/QuickActions';
import RecentTransactions from '../components/RecentTransactions';
import BottomNav from '../components/BottomNav';
import AddTransactionModal from '../components/AddTransactionModal';

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);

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

  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#111114]">
      <div className="max-w-md mx-auto">
        <div className="px-6">
          <TopHeader />
          <BalanceSection balance={balance} />
        </div>

        <QuickActions />

        <RecentTransactions transactions={formattedTransactions} />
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