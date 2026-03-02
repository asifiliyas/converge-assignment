"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Star } from "lucide-react";
import { Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface NewArrivalsProps {
    products: Product[];
}

export function NewArrivals({ products }: NewArrivalsProps) {
    const [sliderIndex, setSliderIndex] = useState(0);
    // Take first 3 for slider, next 3 for list
    const sliderProducts = products.slice(0, 3);
    const listProducts = products.slice(3, 6);

    useEffect(() => {
        const interval = setInterval(() => {
            setSliderIndex((prev) => (prev + 1) % sliderProducts.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [sliderProducts.length]);

    return (
        <section className="py-12 bg-white">
            <div className="section-container">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-6">
                    <div className="space-y-2 text-left w-full md:w-auto">
                        <p className="text-xs font-black text-primary-blue uppercase tracking-[0.2em]">Latest Additions</p>
                        <h2 className="text-5xl font-black text-text-dark tracking-tighter uppercase">New Arrivals</h2>
                    </div>

                    <div className="w-full md:w-auto flex justify-start">
                        <Link
                            href="/category"
                            className="bg-primary-blue text-white px-8 py-3.5 rounded-[6px] font-semibold text-[12px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-blue-100 flex items-center gap-2"
                        >
                            View All Products <ChevronRight size={16} />
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left Side: Vertical Slider Section */}
                    <div className="relative h-[600px] bg-[#FDF6F6] rounded-[6px] overflow-hidden p-5 md:p-8 flex flex-col items-start border border-gray-50">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={sliderIndex}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.5 }}
                                className="flex flex-col items-start h-full w-full"
                            >
                                <div className="w-full text-left mb-6">
                                    <h3 className="text-3xl font-semibold text-text-dark tracking-tight uppercase max-w-sm leading-tight">
                                        {sliderProducts[sliderIndex].name}
                                    </h3>
                                </div>

                                <div className="w-full flex justify-start mb-10">
                                    <Link
                                        href={`/product/${sliderProducts[sliderIndex].id}`}
                                        className="bg-[#2B68FF] text-white px-8 py-3.5 rounded-[6px] font-semibold text-[12px] uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-blue-100 hover:scale-105 transition-all"
                                    >
                                        Shop Now <ArrowRight size={16} />
                                    </Link>
                                </div>

                                <div className="relative w-full flex-grow flex items-center justify-center px-4">
                                    <Image
                                        src={sliderProducts[sliderIndex].image}
                                        alt={sliderProducts[sliderIndex].name}
                                        fill
                                        className="object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.15)]"
                                    />
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Slide Dots */}
                        <div className="absolute bottom-10 flex gap-2">
                            {sliderProducts.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSliderIndex(i)}
                                    className={`w-2 h-2 rounded-full transition-all ${sliderIndex === i ? "bg-primary-blue w-6" : "bg-gray-200"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Three Rows Section */}
                    <div className="flex flex-col gap-6 justify-between h-[600px]">
                        {listProducts.map((product, idx) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="group flex items-center bg-[#F8F9FA] rounded-[6px] p-6 h-[185px] border border-transparent hover:border-gray-200 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:shadow-gray-100"
                            >
                                {/* Left side of row: Square Image */}
                                <div className="relative w-36 h-36 bg-white rounded-[6px] overflow-hidden p-4 shrink-0 shadow-sm">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-contain transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                </div>

                                {/* Right side of row: Info */}
                                <div className="ml-8 flex flex-col gap-2">
                                    <Link href={`/product/${product.id}`}>
                                        <h4 className="text-xl font-semibold text-text-dark hover:text-primary-blue transition-colors line-clamp-1 tracking-tight">
                                            {product.name}
                                        </h4>
                                    </Link>

                                    <div className="flex items-center gap-1 text-yellow-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={16} fill="currentColor" className="stroke-none" />
                                        ))}
                                        <span className="text-[10px] font-black text-gray-300 ml-1 uppercase">({product.reviewsCount})</span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl font-semibold text-text-dark tracking-tighter">
                                            {formatPrice(product.price)}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
