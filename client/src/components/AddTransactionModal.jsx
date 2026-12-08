import { useState, useEffect } from "react";
import { X } from 'lucide-react';
import api from '../api/axios';

const CATEGORIES = ['Groceries', 'Transport', 'Entertainment', 'Rent & Utilities', 'Food', 'Salary', 'Other'];

export default function AddTransactionModal({ isOpen, initialType = 'expense', onClose, onAdded }) {
    const [type, setType] = useState(initialType);
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategrory] = useState('Groceries');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [error, setError] = useState('');
    const [hasSwitched, setHasSwitched] = useState(false);

    useEffect(() => {
        if (isOpen) setHasSwitched(false);
    }, [isOpen]);
    
    useEffect(() => {
        if (isOpen) setHasSwitched(false);
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const { data, setDate } = await api.post('/transactions', {
                title,
                amount: Number(amount),
                type,
                category,
                date
            });
            onAdded(data);
            setTitle('');
            setAmount('');
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add transaction');
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-6">
            <div className={`w-full max-w-md bg-white rounded-3xl p-6 space-y-5 shadow-xl ${!hasSwitched ? 'animate-modal-up' : ''}`}>
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#111114]">Add Transaction</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-9 h-9 rounded-full bg-[#f3f4f6] flex items-center justify-center text-[#111114] cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Type Toggle */}
                <div className="relative bg-[#f3f4f6] p-1 rounded-full grid grid-cols-2 h-11">
                    {/* Slide white pill */}
                    <div className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-white rounded-full shadow-sm transition-transform duration-300 ease-in-out ${
                        type === 'income' ? 'translate-x-full' : 'translate-x-0'
                    }`}
                    />
                    {['expense', 'income'].map((t) => (
                        <button
                        key={t}
                        type="button"
                        onClick={() => {
                            setHasSwitched(true);
                            setType(t);
                        }}
                        className={`relative z-10 rounded-full text-sm capitalize transition-colors cursor-pointer ${
                            type === t
                            ?  'text-[#111114] font-semibold'
                            : 'text-[#6b7280] font-medium'
                        }`}
                        >
                            {t}

                        </button>
                    ))}
                </div>

                {error && (
                    <p className="text-sm text-red-600 bg-red-50 rounded-2xl px-4 py-2">{error}</p>
                )}

                <form key={type} onSubmit={handleSubmit} className={`space-y-3.5 ${ hasSwitched ? type === 'income'
                    ? 'animate-form-right'
                    : 'animate-form-left'
                    : 'animate-modal-up'
                 }`}>
                    <input
                        type="text"
                        placeholder="Title (eg. Supermart Groceries)"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl bg-[#f3f4f6] text-sm text-[#111114] focus:outline-none focus:ring-2 focus:ring-[#9768fe]"
                    />

                    <input
                        type="number"
                        placeholder="Amount"
                        required
                        min="0.01"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl bg-[#f3f4f6] text-sm text-[#111114] focus:outline-none focus:ring-2 focus:ring-[#9768fe]"
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategrory(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl bg-[#f3f4f6] text-sm text-[#111114] focus:outline-none focus:ring-2 focus:ring-2 focus:ring-[#9768fe]">
                        {CATEGORIES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>

                    <input type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl bg-[#f3f4f6] text-sm text-=[#111114] focus:outline-none focus:ring-2 focus:ring-[#9768fe]"
                    />

                    <button
                        type="submit"
                        className="w-full h-12 rounded-full bg-[#141416] hover:bg-black text-white text-sm font-semibold transition cursor-pointer"
                    >
                        Save Transaction
                    </button>
                </form>
            </div>
        </div>
    );
}