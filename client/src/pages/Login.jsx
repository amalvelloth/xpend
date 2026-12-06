import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import TopHeader from '../components/TopHeader';
import { Mail, Lock, Eye, EyeOff, User } from 'lucide-react';
import xpendLogo from '../assets/xpend-logo.svg';

export default function Login() {
    const [mode, setMode] = useState('login'); // 'login' | 'signup'
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (mode === 'login') {
                await login(email, password);
            } else {
                await register(name, email, password);
            }
            navigate('/');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                (mode === 'login' ? 'Login failed' : "Registration failed")
            );
        }
    };

    return (
        <div className="min-h-screen bg-white text-[#111114] flex flex-col justify-between px-5 py-4">
            <div className="w-full max-w-md mx-auto space-y-7">
                
                {/* Header */}
                <TopHeader />
                <div className="space-y-2 mt-16">
                        <h1 className="text-3xl font-bold tracking-tight text-[#111114] leading-tight">
                            Welcome to
                            <br />
                            Xpend
                        </h1>
                        <p className="text-sm text-[#6b7280]">
                            Track expenses, manage budgets, and stay in control.
                        </p>
                    </div>

                {/* Mode Toggle */}
                <div className="relative bg-[#f3f4f6] p-1 rounded-full grid grid-cols-2 h-12">
                    {/* Sliding white pill */}
                    <div className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-white rounded-full shadow-sm transition-transform duration-300 ease-in-out ${
                        mode === 'signup' ? 'translate-x-full' : 'translate-x-0'
                    }`} />

                    <button
                    type="button"
                    onClick={() => {
                        setMode('login');
                        setError('');
                    }}
                    className={`relative z-10 rounded-fill text-sm transition-colors cursor -pointer ${
                        mode === 'login'
                        ? 'text-[#111114] font-semibold'
                        : 'text-[#6b7280] font-semibold'
                    }`}
                    >
                        Log in
                    </button>

                    <button
                    type="button"
                    onClick={() => {
                        setMode('signup');
                        setError('');
                    }}
                    className={`relative z-10 rounded-full text-sm transition-colors cursor-pointer ${
                        mode === 'signup'
                        ? 'text-[#111114] font-semibold'
                        : 'text-[#6b7280] font-semibold'
                    }`}
                    >
                        Sign up
                    </button>
                </div>

                {/* Form */}
                <form key={mode} 
                onSubmit={handleSubmit} 
                className={`space-y-4 ${
                    mode === 'signup' ? 'animate-form-right' : 'animate-form-left'
                }`}>
                    {error && (
                        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-2xl px-4 py-2.5">
                            {error}
                        </p>
                    )}

                    {mode === 'signup' && (
                        <div className="space-y-1.5">
                            <label className="block text-sm text-[#6b7280]">Full name</label>
                            <div className="relative flex items-center">
                                <User className="w-4 h-4 text-[#6b7280] absolute left-4" />
                                <input type="text"
                                    required
                                    placeholder="Alex Morgan"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#f3f4f6] text-sm text-[#111114] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#9768fe]"
                                />
                            </div>
                        </div>
                    )}

                    <div className="space-y-1 5">
                        <label className="block text-sm text-[#6b7280]">Email address</label>
                        <div className="relative flex items-center">
                            <Mail className="w-4 h-4 text-[#6b7280] absolute left-4" />
                            <input
                                type="email"
                                required
                                placeholder="alex@xpend.app"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#f3f4f6] text-sm text-[#111114] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#9768fe]"
                            />
                        </div>
                    </div>

                    <div className="space-y-1 5">
                        <label className="block text-sm text-[#6B7280]">Password</label>
                        <div className="relative flex items-center">
                            <Lock className="w-4 h-4 text-[#6b7280] absolute left-4" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                required
                                minLength={6}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-11 pr-11 py-3 rounded-2xl bg-[#f3f4f6] text-sm text-[#111114] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#9768fe]"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 text-[#6b7280] cursor-pointer"
                            >
                                {showPassword ? (
                                    <EyeOff className="w-4 h-4" />
                                ) : (
                                    <Eye className="w-4 h-4" />
                                )}
                            </button>
                        </div>
                    </div>

                    {mode === 'login' && (
                        <div className="text-right">
                            <button
                                type="button"
                                className="text-xs font-medium text-[#9768fe] hover:underline cursor-pointer"
                            >
                                Forgot Password?
                            </button>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full h-12 rounded-full bg-[#141416] hover:bg-black text-white text-sm font-semibold transition cursor-pointer"
                    >
                        {mode === 'login' ? 'log in to Xpend' : 'Create account'}
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-xs text-[#6b27280]">or continue with</span>
                    <div className="flex-1 h-px bg-gray-200" />
                </div>

                {/* Social Buttons */}
                <div className="grid grid-cols-2 gap-3">
                    <button
                        type="button"
                        className="h-12 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
                    >
                        Google
                    </button>
                </div>
            </div>

            {/* Footer */}
            <p className="text-xs text-[#6b7280] text-center mt-8">
                Protected by 256-bit encryption.
            </p>
        </div>
    );
}