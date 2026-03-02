"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { MinimalFooter } from "@/components/layout/MinimalFooter";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/products";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
    { name: "All", slug: "all" },
    { name: "Laptops", slug: "laptop" },
    { name: "Phones", slug: "phone" },
    { name: "Watches", slug: "watch" },
    { name: "Cameras", slug: "camera" },
    { name: "Headphones", slug: "headphone" },
    { name: "Video Games", slug: "video-game" }
];

function CategoryContent() {
    const searchParams = useSearchParams();
    const filterParam = searchParams.get("filter");

    const [activeCategory, setActiveCategory] = useState(filterParam || "all");

    useEffect(() => {
        if (filterParam) {
            setActiveCategory(filterParam);
        }
    }, [filterParam]);

    const filteredProducts = activeCategory === "all"
        ? products
        : products.filter(p => {
            const categoryMatch = p.category.toLowerCase().includes(activeCategory.toLowerCase());
            // Basic mapping for plural sounds or slug differences
            if (activeCategory === "laptop") return p.category.toLowerCase().includes("laptop");
            if (activeCategory === "phone") return p.category.toLowerCase().includes("phone");
            if (activeCategory === "watch") return p.category.toLowerCase().includes("watch");
            return categoryMatch;
        });

    return (
        <div className="section-container">
            <div className="mb-16">
                <p className="text-xs font-black text-primary-blue uppercase tracking-[0.2em] mb-4">Inventory Catalogue</p>
                <h1 className="text-6xl font-black text-text-dark tracking-tighter uppercase mb-6">Browse Collections</h1>
                <p className="text-gray-400 font-bold max-w-2xl leading-relaxed">
                    Explore our curated selection of high-performance electronics, ranging from bleeding-edge optics to professional audio gear.
                </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-4 mb-16">
                {categories.map((cat) => (
                    <button
                        key={cat.slug}
                        onClick={() => setActiveCategory(cat.slug)}
                        className={`px-10 py-4 rounded-[6px] text-[11px] font-semibold uppercase tracking-widest transition-all ${activeCategory === cat.slug
                            ? "bg-text-dark text-white shadow-2xl shadow-gray-200 scale-105"
                            : "bg-gray-50 text-gray-400 hover:bg-gray-100"
                            }`}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Product Grid */}
            <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
            >
                <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product) => (
                        <motion.div
                            key={product.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredProducts.length === 0 && (
                <div className="text-center py-32 border-2 border-dashed border-gray-100 rounded-[50px]">
                    <p className="text-gray-300 font-black uppercase tracking-[0.3em] text-sm">No artifacts found in this sector.</p>
                </div>
            )}
        </div>
    );
}

export default function CategoryPage() {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Navbar />
            <main className="flex-grow pt-20">
                <Suspense fallback={<div className="section-container py-20 animate-pulse bg-gray-50 rounded-[40px] h-96" />}>
                    <CategoryContent />
                </Suspense>
            </main>
            <MinimalFooter />
        </div>
    );
}
