"use client";

import { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface ProductGridProps {
    title: string;
    products: Product[];
    viewAllLink?: string;
}

export function ProductGrid({ title, products, viewAllLink = "/category" }: ProductGridProps) {
    return (
        <section className="py-12 bg-white">
            <div className="section-container">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-6">
                    <div className="space-y-2 text-left">
                        <p className="text-xs font-black text-primary-blue uppercase tracking-[0.2em]">Curated Selection</p>
                        <h2 className="text-5xl font-black text-text-dark tracking-tighter uppercase">{title}</h2>
                    </div>

                    <div className="w-full md:w-auto flex justify-start">
                        <Link
                            href={viewAllLink}
                            className="bg-primary-blue text-white px-8 py-3.5 rounded-xl font-black text-[11px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-blue-100 flex items-center gap-2"
                        >
                            View All Products <ChevronRight size={16} />
                        </Link>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
