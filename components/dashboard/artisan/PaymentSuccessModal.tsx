"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface PaymentSuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
    amount?: string;
    senderName?: string;
    jobId?: string;
}

export default function PaymentSuccessModal({
    isOpen,
    onClose,
    amount = "45,000",
    senderName = "Adewale Thompson",
    jobId = "ART-98234"
}: PaymentSuccessModalProps) {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="w-full max-w-[540px] bg-white rounded-3xl overflow-hidden shadow-2xl relative"
                >
                    {/* Background Decorations */}
                    <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
                        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-green/20 rounded-full blur-[120px] animate-pulse"></div>
                    </div>

                    <div className="relative z-10 p-10 md:p-14 text-center">
                        {/* Success Icon */}
                        <div className="inline-flex items-center justify-center size-28 bg-brand-green/10 rounded-full mb-10">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 12 }}
                                className="size-16 bg-brand-green rounded-full flex items-center justify-center shadow-lg shadow-brand-green/30"
                            >
                                <span className="material-symbols-outlined text-white text-4xl font-black">check</span>
                            </motion.div>
                        </div>

                        {/* Headline */}
                        <div className="mb-10">
                            <p className="text-brand-green font-black uppercase tracking-[0.2em] text-xs mb-3">Transaction Successful</p>
                            <h2 className="text-gray-900 tracking-tight text-4xl font-black leading-tight mb-3">
                                ₦{amount} Received!
                            </h2>
                            <p className="text-gray-500 text-base font-medium max-w-sm mx-auto leading-relaxed">
                                Your payment from <span className="font-bold text-gray-900">{senderName}</span> has been successfully processed and added to your wallet.
                            </p>
                        </div>

                        {/* Details List */}
                        <div className="bg-gray-50 rounded-2xl p-6 mb-10 border border-gray-100">
                            <div className="flex justify-between items-center py-3.5 border-b border-gray-200">
                                <p className="text-gray-500 text-sm font-bold">Customer Name</p>
                                <p className="text-gray-900 text-sm font-black">{senderName}</p>
                            </div>
                            <div className="flex justify-between items-center py-3.5 border-b border-gray-200">
                                <p className="text-gray-500 text-sm font-bold">Job ID</p>
                                <p className="text-gray-900 text-sm font-black">#{jobId}</p>
                            </div>
                            <div className="flex justify-between items-center py-3.5">
                                <p className="text-gray-500 text-sm font-bold">Completion Date</p>
                                <p className="text-gray-900 text-sm font-black">{new Date().toLocaleDateString()}</p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={onClose}
                                className="flex-1 bg-brand-green hover:bg-green-700 text-white font-black py-4 px-6 rounded-2xl transition-all shadow-xl shadow-brand-green/20 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                            >
                                <span className="material-symbols-outlined text-xl">account_balance_wallet</span>
                                View Wallet
                            </button>
                            <button
                                onClick={onClose}
                                className="flex-1 bg-white border-2 border-brand-green/20 hover:border-brand-green/40 text-brand-green font-black py-4 px-6 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                            >
                                <span className="material-symbols-outlined text-xl">grid_view</span>
                                Continue
                            </button>
                        </div>

                        <p className="mt-10 text-[10px] text-gray-400 uppercase tracking-[0.2em] font-black opacity-50">
                            Securely Handled by Artisans Escrow Systems
                        </p>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
