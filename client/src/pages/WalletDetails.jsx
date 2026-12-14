import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import api from '../api/axios';
import RecentTransactions from '../components/RecentTransactions';
import BottomNav from '../components/BottomNav';
import AddTransactionModal from '../components/AddTransactionModal';
import { ArrowLeft, ShoppingCart, Car, Film, Home, Utensils, Tag } from 'lucide-react';

const CATEGORY_COLORS = {
  groceries: '#9768fe',
  transport: '#219ffb',
  entertainment: '#01b84f',
  'rent & utilities': '#ff7303',
};

const CATEGORY_META = {
  groceries: { color: '#9768fe', bg: 'bg-[#9768fe]', lip: 'bg-[#7a46eb]', icon: ShoppingCart },
  transport: { color: '#219ffb', bg: 'bg-[#219ffb]', lip: 'bg-[#1084df]', icon: Car },
  entertainment: { color: '#01b84f', bg: 'bg-[#01b84f]', lip: 'bg-[#00943e]', icon: Film },
  'rent & utilities': { color: '#ff7303', bg: 'bg-[#ff7303]', lip: 'bg-[#d95f00]', icon: Home },
  food: { color: '#f43f5e', bg: 'bg-[#f43f5e]', lip: 'bg-[#e11d48]', icon: Utensils },
  other: { color: '#64748b', bg: 'bg-[#64748b]', lip: 'bg-[#475569]', icon: Tag },
}



function ChartTooltip({ active, payload, accentColor }) {
  if (!active || !payload || !payload.length) return null;
  const point = payload[0].payload;

  return (
    <div className="bg-[#111114] text-white rounded-xl px-3 py-2 shadow-lg flex items-center gap-2.5">
      <div
        className="w-0.5 h-7 rounded-full shrink-0"
        style={{ backgroundColor: accentColor }}
      />
      <div>
        <p className="text-xs font-semibold leading-tight">
          ₹{point.amount.toFixed(2)}
        </p>
        <p className="text-[11px] text-gray-300 leading-tight mt-0.5">
          {point.fullDate}
        </p>
      </div>
    </div>
  );
}

export default function WalletDetails() {
  const { category } = useParams();
  const navigate = useNavigate();
  const categoryName = decodeURIComponent(category || 'Groceries');
  const meta = CATEGORY_META[categoryName.toLowerCase()] || CATEGORY_META.groceries;
  const accentColor = meta.color;
  const CategoryIcon = meta.icon;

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

  const categoryExpenses = transactions.filter(
    (t) =>
      t.type === 'expense' &&
      t.category?.toLowerCase() === categoryName.toLowerCase()
  );

  const monthYearLabel = new Date(
    categoryExpenses[0]?.date || categoryExpenses[0]?.createdAt || Date.now()
  ).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).replace(' ', ', ');

  const totalSpent = categoryExpenses.reduce((sum, t) => sum + t.amount, 0);


  // Group expenses by date (chronological) for Recharts
  const groupedByDate = categoryExpenses.reduce((acc, t) => {
    const d = new Date(t.date || t.createdAt);
    const key = d.toISOString().split('T')[0];
    if (!acc[key]) {
      acc[key] = {
        key,
        shortDate: d.toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
        }),
        fullDate: d.toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        amount: 0,
      };
    }
    acc[key].amount += t.amount;
    return acc;
  }, {});

  const chartData = Object.values(groupedByDate).sort((a, b) =>
    a.key.localeCompare(b.key)
  );

  const formattedTransactions = categoryExpenses.map((t) => ({
    ...t,
    date: new Date(t.date || t.createdAt).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  }));

  return (
    <div className="h-dvh overflow-hidden flex flex-col bg-white text-[#111114]">
      <div className="w-full max-w-md mx-auto px-6 pt-3 space-y-5 shrink-0">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-9 h-9 rounded-full bg-[#f3f4f6] flex items-center justify-center text-[#111114] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-base font-semibold text-[#111114]">
            Wallet details
          </h1>
        </div>

        <div className="flex items-center gap-3 5">
          {/* mini wallet card */}
          <div className="relative w-14 h-12 shrink-0">
            <div className={`absolute top-0 inset-x-1.5 h-8 rounded-xl ${meta.lip}`} />
            <div className={`relative mt-1 h-11 rounded-xl ${meta.bg} p-1.5 flex items-end`}>
              <div className='w-5 h-5 rounded-full bg-white/20 flex items-center justify-center'>
                <CategoryIcon className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>

          {/* Category Total */}
          <div className="space-y-1">
            <p className="text-[13px] text-[#6b7280]">{categoryName}</p>
            <p className="text-[32px] font-bold tracking-tight text-[#111114]">
              <span className="text-xl font-medium mr-0.5">₹</span>
              {totalSpent.toLocaleString('en-IN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
        </div>



        {/* Recharts Area Chart Card */}
        <div
          id="wallet-chart-card"
          className="rounded-3xl bg-[#f9fafb] border border-gray-100 p-4 space-y-2"
        >
          <div className='flex flex-col items-start gap-2'>
            <p className='text-sm font-semibold text-[#111114] mb-1'>
              {monthYearLabel}
            </p>
            <div className='flex items-center justify-center gap-2'>
              <p className="text-lg w-fit font-bold text-[#111114]">
                ₹
                {totalSpent.toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
              <p className="text-xs w-fit text-[#6b7280]">Spent</p>
            </div>
          </div>

          {chartData.length === 0 ? (
            <p className="text-xs text-[#6b7280] py-8 text-center">
              No expenses recorded in {categoryName} yet.
            </p>
          ) : (
            <div className="h-36 w-full [&_.recharts-wrapper]:outline-none [&_svg]:outline-none [&_svg]:overflow-visible">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="walletAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={accentColor} stopOpacity={0.28} />
                      <stop offset="100%" stopColor={accentColor} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    vertical={false}
                    stroke="#e5e7eb"
                    strokeOpacity={0.7}
                  />
                  <XAxis
                    dataKey="shortDate"
                    axisLine={false}
                    tickLine={false}
                    dy={6}
                    interval={0}
                    tick={({ x, y, payload, index, visibleTicksCount }) => {
                      const textAnchor =
                        index === 0
                          ? 'start'
                          : index === visibleTicksCount - 1
                            ? 'end'
                            : 'middle';
                      return (
                        <text
                          x={x}
                          y={y + 12}
                          textAnchor={textAnchor}
                          fill="#6b7280"
                          fontSize={11}
                        >
                          {payload.value}
                        </text>
                      );
                    }}
                    ticks={
                      chartData.length > 2
                        ? [
                          chartData[0].shortDate,
                          chartData[Math.floor(chartData.length / 2)].shortDate,
                          chartData[chartData.length - 1].shortDate,
                        ]
                        : undefined
                    }
                  />
                  <Tooltip
                    content={<ChartTooltip accentColor={accentColor} />}
                    cursor={{
                      stroke: accentColor,
                      strokeWidth: 1.5,
                      strokeDasharray: '4 4',
                    }}
                  />
                  <Area
                    type="linear"
                    dataKey="amount"
                    stroke={accentColor}
                    strokeWidth={2}
                    fill="url(#walletAreaGrad)"
                    activeDot={{
                      r: 5,
                      fill: accentColor,
                      stroke: '#ffffff',
                      strokeWidth: 2,
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Filtered RecentTransactions */}
      <div className="w-full max-w-md mx-auto mt-4 flex-1 min-h-0 flex flex-col">
        <RecentTransactions
          transactions={formattedTransactions}
          stopAtId="wallet-chart-card"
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

