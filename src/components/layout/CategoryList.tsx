"use client";

import { Laptop, Smartphone, Watch, Camera, Headphones, Gamepad2, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const categories = [
    { name: "Laptop", Icon: Laptop, color: "bg-blue-50 text-blue-600", slug: "laptop" },
    { name: "Phone", Icon: Smartphone, color: "bg-cyan-50 text-cyan-600", slug: "phone" },
    { name: "Watch", Icon: Watch, color: "bg-orange-50 text-orange-600", slug: "watch" },
    { name: "Camera", Icon: Camera, color: "bg-indigo-50 text-indigo-600", slug: "camera" },
    { name: "Headphone", Icon: Headphones, color: "bg-purple-50 text-purple-600", slug: "headphone" },
    { name: "Video Game", Icon: Gamepad2, color: "bg-red-50 text-red-600", slug: "video-game" },
];

export function CategoryList() {
    return (
        <section className="py-10 bg-white">
            <div className="section-container">
                {/* Section Header */}
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-black text-text-dark tracking-tighter uppercase">Browse by Category</h2>

                    <div className="flex gap-2">
                        <button className="w-10 h-10 border border-gray-100 rounded-lg flex items-center justify-center hover:bg-white hover:shadow-md transition-all">
                            <ChevronLeft size={20} />
                        </button>
                        <button className="w-10 h-10 bg-primary-blue text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-all shadow-lg shadow-blue-100">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {categories.map((cat, idx) => (
                        <Link
                            key={idx}
                            href={`/category?filter=${cat.slug}`}
                            className="group flex flex-col items-center gap-4 p-6 rounded-2xl border border-gray-50 hover:border-transparent transition-all duration-500 hover:shadow-2xl hover:shadow-gray-100 bg-white"
                        >
                            <div className={cn(
                                "w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110",
                                cat.color
                            )}>
                                <cat.Icon size={52} strokeWidth={1.2} />
                            </div>
                            <span className="font-black text-text-dark uppercase tracking-widest text-[9px] group-hover:text-primary-blue transition-colors">
                                {cat.name}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
