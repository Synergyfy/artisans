"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onPaymentSuccess: () => void;
    amount?: string;
    artisanName?: string;
}

export default function PaymentModal({
    isOpen,
    onClose,
    onPaymentSuccess,
    amount = "185.50",
    artisanName = "Marcus Rivera"
}: PaymentModalProps) {
    const [selectedMethod, setSelectedMethod] = useState<'card' | 'wallet' | 'bank'>('card');
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePay = () => {
        setIsProcessing(true);
        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            onPaymentSuccess();
        }, 2000);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 text-gray-900">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="w-full max-w-[600px] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
                >
                    <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                        <h2 className="text-xl font-black text-gray-900 tracking-tight">Confirm Payment</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>

                    <div className="p-6 md:p-8 overflow-y-auto">
                        <div className="flex flex-col gap-6">
                            {/* Breakdown Section */}
                            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">Payment Breakdown</h3>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">Artisan Labor (3 hrs)</span>
                                        <span className="font-bold">₦120.00</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">Service Fee</span>
                                        <span className="font-bold">₦15.00</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">Material Costs</span>
                                        <span className="font-bold">₦45.50</span>
                                    </div>
                                    <div className="pt-4 mt-2 border-t border-dashed border-gray-200">
                                        <div className="flex justify-between items-center">
                                            <p className="font-black text-brand-green uppercase tracking-wider">Total</p>
                                            <p className="text-2xl font-black tracking-tight text-gray-900">₦{amount}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Method Selection */}
                            <div className="flex flex-col gap-3">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">Select Payment Method</h3>

                                {/* Saved Card */}
                                <div
                                    onClick={() => setSelectedMethod('card')}
                                    className={`border-2 rounded-xl p-4 flex items-center gap-4 cursor-pointer transition-all hover:shadow-md ${selectedMethod === 'card' ? 'border-brand-green bg-brand-green/5' : 'bg-white border-transparent shadow-sm ring-1 ring-gray-100'}`}
                                >
                                    <div className="bg-brand-green/10 p-2.5 rounded-lg text-brand-green">
                                        <span className="material-symbols-outlined">credit_card</span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-bold text-sm text-gray-900">Saved Card</p>
                                        <p className="text-xs text-gray-500">Visa ending in •••• 4242</p>
                                    </div>
                                    <div className={`size-5 rounded-full border-2 flex items-center justify-center transition-all ${selectedMethod === 'card' ? 'border-brand-green' : 'border-gray-300'}`}>
                                        {selectedMethod === 'card' && <div className="size-2.5 rounded-full bg-brand-green" />}
                                    </div>
                                </div>

                                {/* Wallet */}
                                <div
                                    onClick={() => setSelectedMethod('wallet')}
                                    className={`border-2 rounded-xl p-4 flex items-center gap-4 cursor-pointer transition-all hover:shadow-md ${selectedMethod === 'wallet' ? 'border-brand-green bg-brand-green/5' : 'bg-white border-transparent shadow-sm ring-1 ring-gray-100'}`}
                                >
                                    <div className="bg-brand-green/10 p-2.5 rounded-lg text-brand-green">
                                        <span className="material-symbols-outlined">account_balance_wallet</span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-bold text-sm text-gray-900">Artisans Wallet</p>
                                        <p className="text-xs text-gray-500">Balance: ₦420.00</p>
                                    </div>
                                    <div className={`size-5 rounded-full border-2 flex items-center justify-center transition-all ${selectedMethod === 'wallet' ? 'border-brand-green' : 'border-gray-300'}`}>
                                        {selectedMethod === 'wallet' && <div className="size-2.5 rounded-full bg-brand-green" />}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 border-t border-gray-100 bg-gray-50/50">
                        <button
                            onClick={handlePay}
                            disabled={isProcessing}
                            className="w-full bg-brand-green text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-green/20 hover:bg-green-700 active:scale-[0.98] transition-all flex items-center justify-center gap-3 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isProcessing ? (
                                <>
                                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                    Processing...
                                </>
                            ) : (
                                <>
                                    Pay ₦{amount}
                                    <span className="material-symbols-outlined">arrow_forward</span>
                                </>
                            )}
                        </button>
                        <p className="mt-4 text-center text-[10px] text-gray-400 font-medium flex items-center justify-center gap-1">
                            <span className="material-symbols-outlined text-xs">lock</span>
                            Secure payment processed by Artisans SafePay
                        </p>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
