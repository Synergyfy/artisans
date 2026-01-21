"use client";

import React, { useEffect, useState } from "react";

interface IncomingRequestOverlayProps {
    onAccept: () => void;
    onDecline: () => void;
}

export default function IncomingRequestOverlay({ onAccept, onDecline }: IncomingRequestOverlayProps) {
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in zoom-in duration-300">
            <div className="w-full max-w-[460px] overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 dark:bg-[#252525] dark:ring-white/10 transition-all duration-300">
                <div className="relative h-56 w-full bg-neutral-200">
                    <img
                        alt="Job Location Map"
                        className="h-full w-full object-cover opacity-90 grayscale-[20%]"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDII7Kn3Ls7fB9qMTSJs37g4Kfey6VTbHv6SNlBbrHRm52nq0bBr2z8WwzxbKpRMSF4TTSZ-fqSzdySxbDNW0khF-PWJ1Wl-h3GIgUgqgHyPKlfa-_SFIFbIIbeeqWbylTKJ94BVQwTTZMljdI2c3QV7zxf8EgItPP3wqXnCmwRfoupmeN9PkuEaspHY0RieVEFhrhAGjDt5KUlJ37rWhuk8S4oPK08q6t5UVDkRSX-VX-751Mr-O3P7QUt_xCApe6EeL05EWvGBG6"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    {/* <button className="absolute top-4 left-4 rounded-full bg-white/90 p-2 text-text-main shadow-sm hover:bg-white dark:bg-black/50 dark:text-white">
                        <span className="material-symbols-outlined text-xl block">arrow_back</span>
                    </button> */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                        <span className="relative flex h-14 w-14">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75 duration-1000"></span>
                            <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-white shadow-xl border-[3px] border-white dark:border-[#252525]">
                                <span className="material-symbols-outlined text-3xl">location_on</span>
                            </span>
                        </span>
                    </div>
                    <div className="absolute bottom-4 right-4 rounded-xl bg-white/95 px-3 py-1.5 text-xs font-bold text-text-main shadow-lg backdrop-blur-md dark:bg-black/80 dark:text-white">
                        <span className="flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-brand-green text-[18px]">near_me</span>
                            2.4 km away
                        </span>
                    </div>
                </div>
                <div className="flex flex-col p-6 pt-5">
                    <div className="mb-5 flex items-start justify-between">
                        <div>
                            <div className="mb-2 flex items-center gap-2">
                                <span className="rounded-md bg-brand-green/10 px-2 py-1 text-[10px] font-extrabold uppercase tracking-widest text-brand-green">Plumbing</span>
                                <span className="rounded-md bg-neutral-100 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-neutral-500 dark:bg-white/10 dark:text-neutral-400">Emergency</span>
                            </div>
                            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white leading-tight">Leaking Sink</h2>
                        </div>
                        <div className="flex flex-col items-end">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-neutral-400">Payout</p>
                            <p className="text-2xl font-extrabold text-brand-green">₦ 85,000</p>
                        </div>
                    </div>
                    <div className="mb-6 flex items-center gap-3 rounded-2xl border border-neutral-100 bg-neutral-50 p-3 dark:border-neutral-700 dark:bg-white/5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-200 text-neutral-500 font-bold dark:bg-neutral-700 dark:text-neutral-300">
                            SJ
                        </div>
                        <div className="flex-1">
                            <h4 className="text-sm font-bold text-gray-900 dark:text-white">Sarah Jenkins</h4>
                            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-neutral-400">
                                <span className="material-symbols-outlined text-[14px] text-yellow-500 fill-current">star</span>
                                <span className="font-bold text-gray-900 dark:text-white">4.9</span>
                                <span>(12 jobs)</span>
                            </div>
                        </div>
                        <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-500 shadow-sm hover:text-brand-green dark:bg-neutral-800 dark:text-neutral-400">
                            <span className="material-symbols-outlined text-[18px]">chat</span>
                        </button>
                    </div>
                    <div className="mb-8 grid grid-cols-2 gap-3 text-sm">
                        <div className="flex flex-col gap-1 rounded-xl bg-neutral-50 px-4 py-3 dark:bg-white/5">
                            <div className="flex items-center gap-2 text-gray-500 dark:text-neutral-400">
                                <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                                <span className="text-xs font-bold uppercase">Date</span>
                            </div>
                            <p className="font-bold text-gray-900 dark:text-white">Today, 2:30 PM</p>
                        </div>
                        <div className="flex flex-col gap-1 rounded-xl bg-neutral-50 px-4 py-3 dark:bg-white/5">
                            <div className="flex items-center gap-2 text-gray-500 dark:text-neutral-400">
                                <span className="material-symbols-outlined text-[18px]">straighten</span>
                                <span className="text-xs font-bold uppercase">Est. Duration</span>
                            </div>
                            <p className="font-bold text-gray-900 dark:text-white">1h - 1.5h</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <button
                            onClick={onDecline}
                            className="group relative flex h-14 flex-1 items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-white text-base font-bold text-gray-500 transition-all hover:bg-neutral-50 hover:text-gray-900 dark:border-neutral-700 dark:bg-transparent dark:text-neutral-400 dark:hover:bg-white/5 dark:hover:text-white"
                        >
                            <span className="relative z-10">Decline</span>
                        </button>
                        <button
                            onClick={onAccept}
                            className="group relative flex h-14 flex-[1.5] items-center justify-center gap-2 overflow-hidden rounded-2xl bg-brand-green text-base font-bold text-white shadow-lg shadow-green-500/25 transition-all hover:bg-green-700 hover:shadow-green-500/40 active:scale-[0.98]"
                        >
                            <span className="relative z-10">Accept Request</span>
                            <span className="material-symbols-outlined relative z-10 transition-transform group-hover:translate-x-1">check_circle</span>
                        </button>
                    </div>
                    <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold text-gray-500 dark:text-neutral-500">
                        <div className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse"></div>
                        Request expires in {formatTime(timeLeft)}
                    </div>
                </div>
            </div>
        </div>
    );
}
