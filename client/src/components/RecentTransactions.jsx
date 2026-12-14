import { useRef, useState } from 'react';
import { Search, ShoppingBag, Coffee, Train, Utensils, ArrowDownLeft, Trash2, Home, Film, Tag } from 'lucide-react';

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
      return { Icon: Utensils, badge: 'bg-rose-100 text-[#f43f5e]' };
    case 'rent & utilities':
      return { Icon: Home, badge: 'bg-orange-100 text-[#ff7303]' };
    case 'entertainment':
      return { Icon: Film, badge: 'bg-emerald-100 text-[#01b84f]' };
    default:
      return { Icon: Tag, badge: 'bg-slate-100 text-[#64748b]' };
  }
};

function SwipeableRow({ onDelete, children }) {
  const [swipeX, setSwipeX] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const swipeRef = useRef({ startX: 0, startOffset: 0 });

  const handlePointerDown = (e) => {
    if (!onDelete) return;
    setSwiping(true);
    swipeRef.current = { startX: e.clientX, startOffset: swipeX };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!swiping) return;
    const delta = e.clientX - swipeRef.current.startX;
    // Clamp between -80 (open) and 0 (closed)
    setSwipeX(Math.min(0, Math.max(-50, swipeRef.current.startOffset + delta)));
  };

  const handlePointerUp = () => {
    if (!swiping) return;
    setSwiping(false);
    // Snap open if swiped past halfway (-40), else snap closed
    setSwipeX(swipeX < -40 ? -50 : 0);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl">
      {/* Red Delete button behind the card */}
      {onDelete && (
        <button
          type='button'
          onClick={onDelete}
          aria-label="Delete transaction"
          className='absolute inset-y-0 right-0 w-16 pl-3 bg-red-500 text-white flex items-center justify-center cursor-pointer'>
          <Trash2 className="w-5 h-5" />
        </button>
      )}
      {swipeX < 0 && (
        <div className='pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white to-transparent z-10'></div>
      )}
      {/* Front card (`touch-pan-y` keeps vertical list scrolling working) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{ transform: `translateX(${swipeX}px)` }}
        className={`relative touch-pan-y ${swiping ? '' : 'transition-transform duration-200 ease-out'
          }`}
      >
        {children}
      </div>
    </div>
  )
}

export default function RecentTransactions({
  transactions = DEFAULT_TRANSACTIONS,
  maxDrag = 120,
  stopAtId,
  draggable = true,
  onDelete,
}) {

  const [search, setSearch] = useState('');
  const [offsetY, setOffsetY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ startY: 0, startOffset: 0 });

  const handlePointerDown = (e) => {
    setIsDragging(true);
    dragRef.current = { startY: e.clientY, startOffset: offsetY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const getMaxDrag = () =>
    stopAtId ? (document.getElementById(stopAtId)?.offsetHeight ?? maxDrag) + 16 : maxDrag;

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const delta = e.clientY - dragRef.current.startY;
    const limit = getMaxDrag();
    const next = Math.min(0, Math.max(-limit, dragRef.current.startOffset + delta));
    setOffsetY(next);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    const limit = getMaxDrag();
    setOffsetY(offsetY < -limit / 2 ? -limit : 0);
  };

  const visibleTransactions = transactions.filter(
    (t) =>
      t.title?.toLowerCase().includes(search.toLowerCase()) ||
      t.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section
      style={draggable ? { marginTop: `${offsetY}px` } : undefined}
      className={`relative z-10 flex-1 min-h-0 flex flex-col bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.04)] pt-3 px-5 ${isDragging ? '' : 'transition-[margin] duration-300 ease-out'
        }`}
    >
      {/* Drag Handle + Title */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className={`pt-1 pb-3 shrink-0 select-none ${draggable ? 'cursor-grab active:cursor-grabbing touch-none' : ''
          }`}
      >
        {draggable && (
          <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-3" />
        )}
        <h2 className="text-base font-semibold text-[#111114]">Latest transaction</h2>
      </div>

      {/* Search Input */}
      <div className="relative mb-3 shrink-0">
        <Search className='w-4 h-4 text-[#6b7280] absolute left-4 top-1/2 -translate-y-1/2' />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for any transaction"
          className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-[#f3f4f6] text-sm text-[#111114] placeholder:text-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#9768fe]"
        />
      </div>

      {/* Scrollable transaction list (`overscroll-contain` keeps scroll inside the list) */}
      <div className="relative flex-1 min-h-0 flex flex-col">
        <div className="pointer-events-none absolute top-0 inset-x-0 h-5 bg-gradient-to-b from-white to-transparent z-10" />
        <div className="flex-1 overflow-y-auto overscroll-contain light-scrollbar space-y-3 pt-2 pb-28">
          {visibleTransactions.map((t) => {
            const { Icon, badge } = getCategoryStyle(t.category, t.type);
            const isIncome = t.type === 'income';

            return (
              <SwipeableRow
                key={t._id}
                onDelete={onDelete ? () => onDelete(t._id) : undefined}
              >
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-gray-100 shadow-xs">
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
                    className={`text-sm font-semibold ${isIncome ? 'text-[#01b84f]' : 'text-[#111114]'
                      }`}
                  >
                    {isIncome ? '+' : '-'}₹{t.amount.toFixed(2)}
                  </span>
                </div>
              </SwipeableRow>
            );
          })}
        </div>
      </div>
    </section>
  );
}