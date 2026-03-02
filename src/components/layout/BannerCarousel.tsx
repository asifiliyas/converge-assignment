"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const BANNERS = [
    {
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2000",
        title: "Active Noise Cancellation",
        subtitle: "Immersive audio experience with studio-grade noise isolation."
    },
    {
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=2000",
        title: "Future of Personal Computing",
        subtitle: "Experience the next level of workstation performance."
    },
    {
        image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=2000",
        title: "Sonic Precision Audio",
        subtitle: "Hear every detail with our studio-grade sound systems."
    },
    {
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=2000",
        title: "Intelligent Smart Living",
        subtitle: "Connect your world with seamless automation and smart home excellence."
    }
];

export function BannerCarousel() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % BANNERS.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="pb-12 pt-6">
            <div className="section-container">
                <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden bg-gray-100 border border-gray-50 shadow-2xl shadow-gray-100">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1 }}
                            className="absolute inset-0"
                        >
                            <Image
                                src={BANNERS[index].image}
                                alt={BANNERS[index].title}
                                fill
                                className="object-cover"
                            />
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                            {/* Content */}
                            <div className="absolute inset-0 flex flex-col items-start justify-start text-left p-8 md:p-16 lg:p-24 pt-16 md:pt-24 lg:pt-32">
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-primary-blue font-black uppercase tracking-[0.4em] text-[10px] md:text-xs mb-4"
                                >
                                    Featured Collection
                                </motion.p>
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="text-white text-3xl md:text-5xl lg:text-7xl font-black tracking-tighter uppercase mb-6 max-w-4xl"
                                >
                                    {BANNERS[index].title}
                                </motion.h2>
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-gray-300 text-sm md:text-lg lg:text-xl font-medium max-w-2xl"
                                >
                                    {BANNERS[index].subtitle}
                                </motion.p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Progress indicators */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
                        {BANNERS.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setIndex(i)}
                                className={`h-1.5 rounded-full transition-all duration-500 ${index === i ? "bg-white w-12" : "bg-white/30 w-3"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
