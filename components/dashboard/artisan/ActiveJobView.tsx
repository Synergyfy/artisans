"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useDragControls } from "framer-motion";

interface ActiveJobViewProps {
    onComplete?: () => void;
}

export default function ActiveJobView({ onComplete }: ActiveJobViewProps) {
    const [sliderValue, setSliderValue] = useState(0);
    const [isSliding, setIsSliding] = useState(false);
    const [showNotification, setShowNotification] = useState(true);
    const [showTutorial, setShowTutorial] = useState(false);
    const [jobState, setJobState] = useState<'arriving' | 'in_progress' | 'completing'>('arriving');

    const dragControls = useDragControls();

    useEffect(() => {
        // Auto-dismiss notification after 10 seconds
        const timer = setTimeout(() => {
            setShowNotification(false);
        }, 10000);

        // Show tutorial on first load
        const hasSeenTutorial = localStorage.getItem('artisan_job_tutorial_seen');
        if (!hasSeenTutorial) {
            setShowTutorial(true);
            localStorage.setItem('artisan_job_tutorial_seen', 'true');
        }

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (sliderValue > 95) {
            if (jobState === 'arriving') {
                setJobState('in_progress');
                setSliderValue(0);
            } else if (jobState === 'in_progress') {
                setJobState('completing');
                onComplete?.();
            }
        } else if (!isSliding && sliderValue > 0) {
            setSliderValue(0);
        }
    }, [sliderValue, isSliding, jobState, onComplete]);

    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSliderValue(Number(e.target.value));
    };

    const getSliderText = () => {
        switch (jobState) {
            case 'arriving': return 'SLIDE TO START JOB';
            case 'in_progress': return 'SLIDE TO FINISH JOB';
            default: return 'COMPLETED';
        }
    };

    return (
        <div className="font-display bg-gray-50 text-gray-900 antialiased h-full w-full overflow-hidden relative selection:bg-brand-green/20 rounded-3xl border border-gray-100 shadow-sm">
            <div className="absolute inset-0 z-0 bg-slate-200">
                {/* SVG Map Background */}
                <svg className="h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 600">
                    <rect fill="#e2e8f0" height="100%" width="100%"></rect>
                    <rect fill="#f1f5f9" height="800" width="1000" x="-100" y="-100"></rect>
                    <path d="M520 320 L680 320 L680 480 L520 480 Z" fill="#dcfce7"></path>
                    <path d="M100 100 L250 100 L250 250 L100 250 Z" fill="#e0f2fe"></path>
                    <path d="M-50 100 L 850 100" fill="none" stroke="white" strokeWidth="20"></path>
                    <path d="M-50 300 L 850 300" fill="none" stroke="white" strokeWidth="20"></path>
                    <path d="M-50 500 L 850 500" fill="none" stroke="white" strokeWidth="24"></path>
                    <path d="M100 -50 L 100 650" fill="none" stroke="white" strokeWidth="20"></path>
                    <path d="M300 -50 L 300 650" fill="none" stroke="white" strokeWidth="16"></path>
                    <path d="M500 -50 L 500 650" fill="none" stroke="white" strokeWidth="20"></path>
                    <path d="M700 -50 L 700 650" fill="none" stroke="white" strokeWidth="16"></path>
                    <path d="M-50 550 L 550 -50" fill="none" stroke="white" strokeWidth="18"></path>
                    <path className="drop-shadow-lg opacity-90" d="M 300 500 L 500 500 L 500 100 L 600 100" fill="none" stroke="#1f7a45" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6"></path>
                    <circle cx="600" cy="100" fill="#1f7a45" fillOpacity="0.15" r="20"></circle>
                    <g transform="translate(300, 500)">
                        <circle fill="#1f7a45" fillOpacity="0.1" r="30"></circle>
                        <circle className="drop-shadow-md" fill="#1f7a45" r="14" stroke="white" strokeWidth="3"></circle>
                        <path d="M-4 4 L0 -6 L4 4 L0 2 Z" fill="white" transform="rotate(90)"></path>
                    </g>
                    <g transform="translate(600, 100)">
                        <rect fill="white" height="22" rx="4" stroke="#e2e8f0" strokeWidth="1" width="80" x="-40" y="-50"></rect>
                        <text fill="#1e293b" fontFamily="Manrope, sans-serif" fontSize="10" fontWeight="700" textAnchor="middle" x="0" y="-35">Sarah Jenkins</text>
                        <path className="drop-shadow-md" d="M0 0 L-10 -26 A 10 10 0 1 1 10 -26 Z" fill="#ef4444" stroke="white" strokeWidth="2" transform="translate(0, -4)"></path>
                        <circle cx="0" cy="-30" fill="white" r="3"></circle>
                    </g>
                </svg>
            </div>

            <div className="relative z-10 flex h-full flex-col justify-between p-4 md:p-6 pointer-events-none">
                <div className="pointer-events-auto mx-auto w-full max-w-lg relative">
                    <AnimatePresence>
                        {showNotification && (
                            <motion.div
                                initial={{ y: -50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -50, opacity: 0 }}
                                drag
                                dragConstraints={{ left: -50, right: 50, top: 0, bottom: 200 }}
                                className="flex items-center justify-between rounded-2xl bg-white/90 p-4 shadow-xl shadow-slate-300/20 backdrop-blur-md border border-white/40 cursor-grab active:cursor-grabbing"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                                        <span className="material-symbols-outlined">near_me</span>
                                    </div>
                                    <div>
                                        <h1 className="text-lg font-extrabold text-gray-900 leading-tight">On My Way</h1>
                                        <p className="text-sm font-medium text-slate-500">Arriving in <span className="text-brand-green font-bold">8 mins</span></p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 border border-slate-100 shadow-inner">
                                        <span className="relative flex h-2.5 w-2.5">
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-75"></span>
                                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-green"></span>
                                        </span>
                                        <span className="text-xs font-bold text-slate-600 tracking-wide">GPS LIVE</span>
                                    </div>
                                    <button
                                        onClick={() => setShowNotification(false)}
                                        className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 active:scale-95 transition-all"
                                    >
                                        <span className="material-symbols-outlined text-sm">close</span>
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="pointer-events-auto absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-2">
                    {/* Map Controls */}
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-lg text-slate-600 hover:bg-slate-50 transition-colors">
                        <span className="material-symbols-outlined">add</span>
                    </button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-lg text-slate-600 hover:bg-slate-50 transition-colors">
                        <span className="material-symbols-outlined">remove</span>
                    </button>
                    <div className="h-2"></div>
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-lg text-brand-green hover:bg-slate-50 transition-colors">
                        <span className="material-symbols-outlined">my_location</span>
                    </button>
                </div>

                <div className="pointer-events-auto mx-auto w-full max-w-lg pb-4">
                    <motion.div
                        drag="y"
                        dragConstraints={{ top: 0, bottom: 0 }}
                        dragElastic={0.1}
                        className="group relative overflow-hidden rounded-3xl bg-white shadow-2xl shadow-slate-400/20 ring-1 ring-black/5 cursor-grab active:cursor-grabbing"
                    >
                        <div className="flex justify-center pt-3 pb-1">
                            <div className="h-1.5 w-12 rounded-full bg-slate-200"></div>
                        </div>
                        <div className="p-6 pt-2">
                            <div className="flex items-start justify-between gap-4 mb-6">
                                <div className="flex items-center gap-4">
                                    <img
                                        src="/assets/images/sarah_profile.png"
                                        alt="Sarah Jenkins"
                                        className="h-16 w-16 shrink-0 rounded-2xl object-cover shadow-inner"
                                    />
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900">Sarah Jenkins</h2>
                                        <p className="text-sm text-slate-500 font-medium">124 Maple Avenue, Springfield</p>
                                        <div className="mt-1.5 inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-bold text-brand-green ring-1 ring-inset ring-green-600/20">
                                            Leaking Sink Repair
                                        </div>
                                    </div>
                                </div>
                                <a className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-brand-green hover:text-white" href="#">
                                    <span className="material-symbols-outlined">call</span>
                                </a>
                            </div>

                            {/* Slide to Start/Finish Slider */}
                            <div className="relative h-16 w-full overflow-hidden rounded-full bg-slate-100 p-1.5 shadow-inner">
                                <div className="absolute inset-0 flex items-center justify-center text-sm font-bold tracking-[0.2em] text-slate-400 z-0 select-none">
                                    {getSliderText()}
                                </div>

                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={sliderValue}
                                    onChange={handleSliderChange}
                                    onMouseDown={() => setIsSliding(true)}
                                    onMouseUp={() => setIsSliding(false)}
                                    onTouchStart={() => setIsSliding(true)}
                                    onTouchEnd={() => setIsSliding(false)}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                                    disabled={jobState === 'completing'}
                                />

                                <div
                                    className="absolute left-1.5 top-1.5 z-10 flex h-[calc(100%-12px)] items-center justify-center rounded-full bg-brand-green text-white shadow-lg transition-all active:cursor-grabbing hover:bg-green-700 pointer-events-none"
                                    style={{ width: `calc(${Math.max(14, sliderValue)}% + 56px)`, maxWidth: 'calc(100% - 12px)' }}
                                >
                                    <div className="absolute right-1 w-12 flex justify-center">
                                        <span className="material-symbols-outlined">arrow_forward</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Tutorial Overlay */}
            {showTutorial && (
                <div
                    onClick={() => setShowTutorial(false)}
                    className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-8 cursor-pointer animate-in fade-in duration-300"
                >
                    <div className="text-center text-white max-w-md space-y-8">
                        <div>
                            <span className="material-symbols-outlined text-6xl mb-4 animate-bounce">swipe</span>
                            <h3 className="text-2xl font-bold mb-2">Interactive Cards</h3>
                            <p className="text-white/80">
                                You can drag the job cards around the screen to see the map better.
                            </p>
                        </div>
                        <div>
                            <span className="material-symbols-outlined text-6xl mb-4 text-brand-green">arrow_forward</span>
                            <h3 className="text-2xl font-bold mb-2">Slide to Update</h3>
                            <p className="text-white/80">
                                Slide the green button all the way to the right to start or finish a job.
                            </p>
                        </div>
                        <p className="text-xs font-bold uppercase tracking-widest text-white/50 pt-8">Tap anywhere to close</p>
                    </div>
                </div>
            )}
        </div>
    );
}
