"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { MoveRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const HERO_ITEMS = [
    {
        id: 1,
        badge: "Top Products Of The Month",
        title: "Micropack MHP Headphone Black",
        description: "The Micropack Headphone offers a stereo PC headset with volume control, a flexible mic arm, adjustable headband.",
        // Using horizontal crop for more tailored fit
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&h=800&fit=crop",
        color: "bg-[#FDF6F6]"
    },
    {
        id: 2,
        badge: "Featured Excellence",
        title: "MacBook Pro M3 Max Graphite",
        description: "The most advanced chips ever built for a personal computer. Experience the power of M3 Max in a sleek new finish.",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&h=800&fit=crop",
        color: "bg-[#F5F7FA]"
    },
    {
        id: 3,
        badge: "Tech Evolution 2024",
        title: "Galaxy Watch Ultra Steel",
        description: "Designed for the toughest conditions. With an all-day battery life and precision GPS for every adventure.",
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=1200&h=800&fit=crop",
        color: "bg-[#FDFBF2]"
    },
    {
        id: 4,
        badge: "Professional Capture",
        title: "Sony Alpha A7 IV Black",
        description: "The perfect hybrid for both photography and filmmaking. High resolution and exceptional video performance.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&h=800&fit=crop",
        color: "bg-[#F9F4F5]"
    }
];

export function Hero() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % HERO_ITEMS.length);
    }, []);

    useEffect(() => {
        if (!isAutoPlaying) {
            if (timeoutRef.current) clearInterval(timeoutRef.current);
            return;
        }

        timeoutRef.current = setInterval(nextSlide, 5000);
        return () => {
            if (timeoutRef.current) clearInterval(timeoutRef.current);
        };
    }, [isAutoPlaying, nextSlide]);

    const handleDotClick = (index: number) => {
        setCurrentIndex(index);
        setIsAutoPlaying(false);
    };

    const currentItem = HERO_ITEMS[currentIndex];

    return (
        <section className={`relative w-full min-h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden transition-colors duration-700 ${currentItem.color} flex items-center`}>
            {/* Background Decorative Circles */}
            <div className="absolute top-1/2 left-3/4 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full opacity-30 blur-[120px] pointer-events-none" />

            <div className="section-container w-full h-full relative z-10 py-12 md:py-0">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="grid grid-cols-1 lg:grid-cols-2 h-full items-center gap-8 md:gap-16 lg:gap-24"
                    >
                        {/* Left Content */}
                        <div className="flex flex-col items-start order-2 lg:order-1 max-w-xl">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="flex items-center gap-3 mb-3"
                            >
                                <div className="w-6 h-6 md:w-8 md:h-8 bg-[#FF3B6B] rounded-full flex items-center justify-center shadow-lg shadow-pink-100">
                                    <Star size={16} className="text-white fill-white" />
                                </div>
                                <span className="text-[#FF3B6B] text-[11px] md:text-xs font-black uppercase tracking-[0.2em]">
                                    {currentItem.badge}
                                </span>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-2xl md:text-3xl lg:text-5xl font-bold text-black leading-[1.05] mb-2 md:mb-4 tracking-[-0.03em] uppercase"
                            >
                                {currentItem.title}
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="text-gray-400 text-sm md:text-lg mb-4 md:mb-6 leading-relaxed font-semibold tracking-tight"
                            >
                                {currentItem.description}
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                <Link
                                    href="/category"
                                    className="bg-[#2B68FF] text-white px-7 py-3 rounded-[6px] font-medium text-xs uppercase tracking-widest flex items-center gap-3 hover:bg-[#1A54E6] transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-blue-100 group"
                                >
                                    Shop Now
                                    <MoveRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </motion.div>
                        </div>

                        {/* Right Image - Horizontal Data used */}
                        <div className="relative h-[300px] md:h-[400px] lg:h-[500px] flex items-center justify-center order-1 lg:order-2">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="relative w-full h-full"
                            >
                                <Image
                                    src={currentItem.image}
                                    alt={currentItem.title}
                                    fill
                                    className="object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.12)]"
                                    priority
                                />
                            </motion.div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Pagination Dots */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
                    {HERO_ITEMS.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => handleDotClick(index)}
                            className={`w-1 h-1 md:w-2 md:h-2 rounded-full transition-all duration-300 ${currentIndex === index
                                ? "bg-[#FF3B6B] scale-125"
                                : "bg-gray-200 hover:bg-gray-300"
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
