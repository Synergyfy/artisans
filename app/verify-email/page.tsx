"use client";

import React, { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function VerifyEmail() {
    const router = useRouter();
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        // Focus first input on mount
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (index: number, value: string) => {
        if (isNaN(Number(value))) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Clear error when user types
        if (error) setError(false);

        // Auto-focus next input
        if (value !== '' && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }

        // Auto-submit if all filled
        if (index === 5 && value !== '') {
            const code = newOtp.join('');
            // We need to wait for state update or pass the new code directly
             // But verifyCode uses state 'otp', so let's call it with the manual code construction or useEffect
             // Better to just let user click or handle validation in useEffect or distinct function
             if (newOtp.every(digit => digit !== '')) {
                 handleVerify(newOtp.join(''));
             }
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        // Handle backspace
        if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = (codeToVerify?: string) => {
        const code = codeToVerify || otp.join('');
        if (code === '225665') {
            setSuccess(true);
            setTimeout(() => {
                router.push('/onboarding/profile');
            }, 1000);
        } else {
            setError(true);
            // Shake animation or visual feedback handled by 'error' state on inputs
            // Reset OTP after short delay? No, let user fix it.
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').slice(0, 6);
        if (!/^\d+$/.test(pastedData)) return;

        const newOtp = [...otp];
        pastedData.split('').forEach((char, i) => {
            if (i < 6) newOtp[i] = char;
        });
        setOtp(newOtp);
        
        if (pastedData.length === 6) {
            handleVerify(pastedData);
        } else if (pastedData.length < 6) {
             inputRefs.current[pastedData.length]?.focus();
        }
    };

    if (success) {
        return (
            <div className="min-h-screen w-full flex flex-col font-display bg-white dark:bg-[#1a1a1a] text-[#101914] antialiased selection:bg-primary/20 overflow-hidden relative items-center justify-center">
                 <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center"
                >
                    <div className="relative mb-8 flex items-center justify-center">
                        <div className="absolute h-40 w-40 animate-pulse rounded-full bg-primary/10"></div>
                        <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-primary text-white shadow-xl shadow-primary/20">
                            <span className="material-symbols-outlined text-6xl font-bold">check</span>
                        </div>
                    </div>
                    <h1 className="text-3xl font-black text-primary mb-2">Verified!</h1>
                    <p className="text-gray-500">Redirecting you to the next step...</p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full flex flex-col font-display bg-white dark:bg-[#1a1a1a] text-[#101914] antialiased selection:bg-brand-green/20 overflow-hidden relative">
            {/* Background Geometric Accents */}
            <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-brand-green/5 blur-3xl"></div>
            <div className="absolute right-[10%] top-[20%] h-24 w-24 rotate-12 rounded-2xl bg-brand-green/5"></div>

            {/* Header */}
            <header className="relative z-10 flex w-full items-center justify-between px-8 py-6 md:px-12 lg:px-20">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green">
                        <span className="material-symbols-outlined">handyman</span>
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#101914] dark:text-white">HandyFlow</h2>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex w-full max-w-[480px] flex-col items-center text-center"
                >
                    <div className="mb-8 p-4 bg-brand-green/10 rounded-full text-brand-green">
                         <span className="material-symbols-outlined text-4xl">lock_open</span>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900 mb-4">
                        Verify your email
                    </h1>
                    <p className="text-gray-500 font-medium mb-10 max-w-sm mx-auto">
                        Please enter the 6-digit code sent to your email address to confirm your account.
                    </p>

                    {/* OTP Inputs */}
                    <div className="flex gap-2 sm:gap-4 mb-8 justify-center w-full">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => { inputRefs.current[index] = el; }}
                                type="text"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                onPaste={handlePaste}
                                className={`w-10 h-12 sm:w-14 sm:h-16 text-center text-2xl font-black rounded-xl border-2 transition-all outline-none focus:ring-4 focus:ring-brand-green/10
                                    ${error 
                                        ? 'border-red-300 bg-red-50 text-red-500 focus:border-red-500' 
                                        : 'border-gray-200 bg-gray-50 text-gray-900 focus:border-brand-green focus:bg-white'
                                    }`}
                            />
                        ))}
                    </div>

                     {error && (
                        <motion.p 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-500 font-bold text-sm mb-6 flex items-center gap-2"
                        >
                            <span className="material-symbols-outlined text-sm">error</span>
                            Incorrect code. Please try again.
                        </motion.p>
                    )}

                    <button
                        onClick={() => handleVerify()}
                        disabled={otp.some(d => d === '')}
                        className="w-full bg-brand-green hover:bg-green-700 text-white font-black py-4 rounded-xl shadow-xl shadow-brand-green/20 hover:scale-[1.01] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed mb-6"
                    >
                        Verify Email
                    </button>

                    <div className="text-sm font-medium text-gray-500">
                        Didn't receive code? <button className="text-brand-green font-bold hover:underline">Resend Code</button>
                    </div>

                    <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-gray-100 text-xs text-gray-400">
                        <p className="uppercase tracking-widest font-black mb-1">Demo Mode</p>
                        <p>Use code <span className="font-mono font-bold text-gray-600 bg-gray-200 px-1 rounded">225665</span> to verify.</p>
                    </div>

                </motion.div>
            </main>

            <footer className="relative z-10 w-full py-6 text-center">
                <p className="text-xs font-medium text-gray-400">HandyFlow Secure Registration © 2026</p>
            </footer>
        </div>
    );
}
