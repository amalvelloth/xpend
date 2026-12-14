import { useState } from "react";
import { Eye, EyeOff, ArrowUp, ArrowDown, ArrowUpNarrowWide, Camera } from 'lucide-react';

export default function BalanceSection({ balance = 0, onAction }) {
    const [hidden, setHidden] = useState(false);

    const actions = [
        { label: 'Expense', icon: ArrowUp },
        { label: 'Income', icon: ArrowDown },
        { label: 'Analytics', icon: ArrowUpNarrowWide },
        { label: 'Scan', icon: Camera },
    ];

    return (
        <section className="py-4 space-y-6">
            {/* Main Balance */}
            <div className="space-y-1">
                <p className="text-xs font-medium text-[#6b7280]">Main balance</p>
                <div className="flex items-center justify-between">
                    <h2 className="text-4xl font-bold tracking-tight text-[#111114]">
                        {hidden ? (
                            '*****'
                        ) : (
                            <>
                                <span className="text-2xl align-top mr-0.5">₹</span>
                                {balance.toLocaleString('en-US', {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })}
                            </>
                        )}
                    </h2>

                    <button
                    type="button"
                    onClick={() => setHidden(!hidden)}
                    aria-label={hidden ? 'Show balance' : 'Hide balance'}
                    className="w-10 h-10 rounded-full bg-white shadow-sm hover:bg-gray-50 flex items-center justify-center text-[#111114] transition cursor-pointer"
                    >
                        {hidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                </div>
            </div>

            {/* Primary Actions */}
            <div className="grid grid-cols-4 gap-3">
                {actions.map(({ label, icon: Icon }) => (
                    <button
                    key={label}
                    type="button"
                    onClick={() => onAction?.(label)}
                    className="flex flex-col items-center gap-1.5 cursor-pointer group"
                    >
                        <div className="w-full h-11 rounded-full bg-white shadow-sm group-hover:bg-gray-50 flex items-center justify-center text-[#111114] transition">
                            <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-medium text-[#111114]">{label}</span>
                    </button>
                ))}
            </div>
        </section>
    )
}