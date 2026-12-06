import { Bell, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import xpendLogo from '../assets/xpend-logo.svg';



export default function TopHeader() {

  const { user, logout } = useAuth();

  
  return (
    <header className="flex items-center justify-between py-2">
      {/* Left: Logo + Brand */}
      <div className="flex items-center gap-2.5">
        <img src={xpendLogo} alt="Xpend logo" className="w-9 h-9" />
        <span className="text-lg font-bold tracking-tight text-[#111114]">
          Xpend
        </span>
      </div>

      {/* Right: Notification Button */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Notifications"
          className="w-11 h-11 rounded-full bg-[#f3f4f6] hover:bg-gray-200 flex items-center justify-center text-[#111114] transition cursor-pointer"
        >
          <Bell className="w-5 h-5" />
        </button>
        
        {user && (
          <button
          type='button'
          onClick={logout}
          aria-label="Logout"
          className='w-11 h-11 rounded-full bg-[#f3f5f6] hover:bg-red-50 hover:text-red-600 flex items-center justify-center text-[#111114] transition cursor-pointer'
          >
            <LogOut className="w-5 h-5" />
          </button>
        )}
      </div>
    </header>
  );
}