import { ShoppingBag, Coffee, Train, Utensils, ArrowDownLeft } from 'lucide-react';

const DEFAULT_TRANSACTIONS = [
  { _id: '1', title: 'Supermart Groceries', date: '14 Sep, 2025', amount: 52.3, type: 'expense', category: 'Groceries' },
  { _id: '2', title: 'Fresh Bakery', date: '14 Sep, 2025', amount: 30.45, type: 'expense', category: 'Food' },
  { _id: '3', title: 'City Metro Pass', date: '13 Sep, 2025', amount: 14.5, type: 'expense', category: 'Transport' },
  { _id: '4', title: 'Corner Coffee', date: '12 Sep, 2025', amount: 6.8, type: 'expense', category: 'Coffee' },
];

const getCategoryStyle = (category, type) => {
  if (type === 'income') {
    return { Icon: ArrowDownLeft, badge: 'bg-emerald-100 text-[#01b84f]' };
  }
  switch (category?.toLowerCase()) {
    case 'groceries':
      return { Icon: ShoppingBag, badge: 'bg-purple-100 text-[#9768fe]' };
    case 'transport':
      return { Icon: Train, badge: 'bg-blue-100 text-[#219ffb]' };
    case 'food':
      return { Icon: Utensils, badge: 'bg-orange-100 text-[#ff7303]' };
    default:
      return { Icon: Coffee, badge: 'bg-emerald-100 text-[#01b84f]' };
  }
};

export default function RecentTransactions({ transactions = DEFAULT_TRANSACTIONS }) {
  return (
    <section className="bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.04)] pt-3 px-5 pb-28 space-y-4">
      {/* Drag Handle */}
      <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto" />

      <h2 className="text-base font-semibold text-[#111114]">Latest transaction</h2>

      <div className="space-y-3">
        {transactions.map((t) => {
          const { Icon, badge } = getCategoryStyle(t.category, t.type);
          const isIncome = t.type === 'income';

          return (
            <div
              key={t._id}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-gray-100 shadow-xs"
            >
              <div className="flex items-center gap-3.5">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center ${badge}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111114]">{t.title}</p>
                  <p className="text-xs text-[#6b7280]">{t.date}</p>
                </div>
              </div>

              <span
                className={`text-sm font-semibold ${
                  isIncome ? 'text-[#01b84f]' : 'text-[#111114]'
                }`}
              >
                {isIncome ? '+' : '-'}₹{t.amount.toFixed(2)}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}