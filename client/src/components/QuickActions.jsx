import { useRef, useState, useEffect } from 'react';
import { ShoppingCart, Car, Film, Home } from 'lucide-react';

const DEFAULT_CATEGORIES = [
  { title: 'Groceries', amount: 1245.3, bg: 'bg-[#9768fe]', lip: 'bg-[#7a46eb]', icon: ShoppingCart },
  { title: 'Transport', amount: 540.0, bg: 'bg-[#219ffb]', lip: 'bg-[#1084df]', icon: Car },
  { title: 'Entertainment', amount: 600.0, bg: 'bg-[#01b84f]', lip: 'bg-[#00943e]', icon: Film },
  { title: 'Rent & Utilities', amount: 1080.5, bg: 'bg-[#ff7303]', lip: 'bg-[#d95f00]', icon: Home },
];

export default function QuickActions({
  categories = [],
  onSelectCategory,
  onSeeAll,
}) {
  const scrollRef = useRef(null);
  const isCarousel = categories.length > 1;
  const items = isCarousel ? [...categories, ...categories, ...categories] : categories;
  const [activeIndex, setActiveIndex] = useState(isCarousel ? categories.length : 0);

  useEffect(() => {
    if (!isCarousel) {
      setActiveIndex(0);
      return;
    }
    const container = scrollRef.current;
    if (!container) return;
    const middleCard = container.children[categories.length];
    if (!middleCard) return;
    container.scrollLeft =
      middleCard.offsetLeft - container.offsetWidth / 2 + middleCard.offsetWidth / 2;
    setActiveIndex(categories.length);
  }, [categories.length, isCarousel]);

  if (categories.length === 0) return null;

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    if (isCarousel) {
      const singleSetWidth = container.scrollWidth / 3;
      if (container.scrollLeft < singleSetWidth * 0.5) {
        container.scrollLeft += singleSetWidth;
      } else if (container.scrollLeft > singleSetWidth * 1.5) {
        container.scrollLeft -= singleSetWidth;
      }
    }

    const containerCenter = container.scrollLeft + container.offsetWidth / 2;
    let closestIdx = 0;
    let minDistance = Infinity;

    Array.from(container.children).forEach((child, idx) => {
      const rect = child.offsetLeft;
      const childCenter = rect + child.offsetWidth / 2;
      const distance = Math.abs(containerCenter - childCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  };

  return (
    <section className="py-4 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between px-6">
        <h2 className="text-base font-semibold text-[#111114]">Quick actions</h2>
        <button
          type="button"
          onClick={onSeeAll}
          className="text-xs font-medium text-[#6b7280] hover:text-[#111114] transition cursor-pointer"
        >
          See All
        </button>
      </div>

      {/* Infinite Horizontal Carousel */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex items-center gap-2 overflow-x-auto no-scrollbar snap-x snap-proximity py-3 px-[calc(50%-90px)]"
      >
        {items.map(({ title, amount, bg, lip, icon: Icon }, idx) => {
          const isCenter = idx === activeIndex;
          return (
            <button
              key={`${title}-${idx}`}
              type="button"
              onClick={() => onSelectCategory?.(title)}
              className={`relative h-48 w-[250px] shrink-0 snap-center text-left cursor-pointer transition-transform duration-300 ${
                isCenter ? 'scale-105 z-10' : 'scale-90 opacity-85'
              }`}
            >
              {/* Darker top lip */}
              <div className={`absolute top-1 inset-x-3 h-[140px] rounded-3xl ${lip}`} />

              {/* Main colored card */}
              <div
                className={`relative mt-2 h-[176px] rounded-3xl ${bg} p-4 flex flex-col justify-between text-white`}
              >
                <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-white/90">{title}</p>
                  <p className="text-lg font-bold tracking-tight">
                    ₹{amount.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}