"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface JobCompletionModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function JobCompletionModal({ isOpen, onClose }: JobCompletionModalProps) {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl relative"
                >
                    <div className="relative h-32 bg-brand-green flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 opacity-20">
                            <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
                            </svg>
                        </div>
                        <div className="relative z-10 h-20 w-20 bg-white rounded-full flex items-center justify-center shadow-lg">
                            <span className="material-symbols-outlined text-4xl text-brand-green">check_circle</span>
                        </div>
                    </div>

                    <div className="p-8 text-center">
                        <h2 className="text-2xl font-black text-gray-900 mb-2">Job Completed!</h2>
                        <p className="text-gray-500 mb-8">Great work! You've successfully marked this job as complete.</p>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Time</p>
                                <p className="text-lg font-black text-gray-900">1h 15m</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Earned</p>
                                <p className="text-lg font-black text-brand-green">₦ 85,000</p>
                            </div>
                        </div>

                        <button
                            onClick={onClose}
                            className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-black transition-all shadow-lg shadow-gray-200"
                        >
                            Return to Dashboard
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
