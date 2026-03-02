"use client";

import { motion } from "framer-motion";

export default function RootLoading() {
    return (
        <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-[1000]">
            <div className="flex flex-col items-center gap-6">
                {/* Logo Animation */}
                <div className="flex items-center gap-2 group">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="w-12 h-12 bg-primary-blue rounded-xl flex items-center justify-center"
                    >
                        <div className="w-8 h-8 border-2 border-white rounded-full flex items-center justify-center">
                            <div className="w-2.5 h-2.5 bg-white rounded-full" />
                        </div>
                    </motion.div>
                    <span className="text-3xl font-black tracking-tight text-text-dark">ELECTRO</span>
                </div>

                {/* Loading Bar */}
                <div className="w-48 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        className="w-full h-full bg-primary-blue"
                    />
                </div>

                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2 animate-pulse">
                    Crafting your premium experience...
                </p>
            </div>
        </div>
    );
}
