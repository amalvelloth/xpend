import { Home, Wallet, Plus, PieChart, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function BottomNav({ active = 'home', onNavigate, onAdd}) {
    const navigate = useNavigate();
    return (
        <nav
        className='fixed bottom-5 left-1/2 -translate-x-1/2 w-[calc(100%-2.5rem)]
        max-w-sm bg-[#141416] text-white rounded-full px-5 py-2.5 shadow-xl flex items-center justify-between z-50'>
            <button
            type="button"
            onClick={() => {
                onNavigate?.('home');
                navigate('/');
            }}
            aria-label="Home"
            className={`p-2 rounded-full transition cursor-pointer ${
                active === 'home' ? 'bg-white/15 text-white' : 'text-gray-400 hover:text-white'
            }`}
            >
                <Home className='w-5 h-5' />
            </button>

            <button
            type="button"
            onClick={() => onNavigate?.('wallets')}
            aria-label="Wallets"
            className={`p-2 rounded-full transition cursor-pointer ${ active === 'wallets' ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
            >
                <Wallet className='w-5 h-5' />
            </button>

            {/* Center White '+' Button*/}
            <button
            type="button"
            onClick={onAdd}
            aria-label='Add transaction'
            className='w-11 h-11 rounded-full bg-white text-[#141416] hover:bg-gray-100 flex items-center justify-center shadow-md transition cursor-pointer'
            >
                <Plus className='w-5 h-5' />
            </button>

            <button
            type='button'
            onClick={() => {
                onNavigate?.('analytics');
                navigate('/analytics');
            }}
            aria-label="Analytics"
            className={`p-2 rounded-full transition cursor-pointer ${
                active === 'analytics' ? 'bg-white/15 text-white' : 'text-gray-400 hover:text-white'
            }`}
            >
                <PieChart className='w-5 h-5' />
            </button>

            <button
            type="button"
            onClick={() => onNavigate?.('settings')}
            aria-label='Settings'
            className={`p-2 rounded-full transition cursor-pointer ${
                active === 'settings' ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
            >
                <Settings className='w-5 h-5' />
            </button>
        </nav>
    )
}