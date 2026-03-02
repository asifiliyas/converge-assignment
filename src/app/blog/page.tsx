"use client";

import { Navbar } from "@/components/layout/Navbar";
import { MinimalFooter } from "@/components/layout/MinimalFooter";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const posts = [
    {
        title: "The Future of Noise Cancellation",
        category: "Audio",
        date: "March 2, 2026",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800",
        excerpt: "Discover how AI is revolutionizing how we hear the world around us with the new MHP series."
    },
    {
        title: "Why OLED is Still King in 2026",
        category: "Displays",
        date: "Feb 28, 2026",
        image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=800",
        excerpt: "Exploring the latest advancements in pixel-perfect display technology and what's coming next."
    },
    {
        title: "Mobile Gaming: Console Power in Pocket",
        category: "Gaming",
        date: "Feb 25, 2026",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800",
        excerpt: "The latest chips are making console-quality gaming a reality on the go. Here are the top devices."
    }
];

export default function BlogPage() {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Navbar />

            <main className="flex-grow pt-20 pb-32">
                <div className="section-container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-24"
                    >
                        <h1 className="text-5xl font-black text-text-dark mb-6 tracking-tighter uppercase">Electro Blog</h1>
                        <p className="text-lg text-gray-400 font-bold uppercase tracking-widest">Insights into the next generation of tech.</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {posts.map((post, idx) => (
                            <motion.article
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative aspect-[16/10] rounded-[6px] overflow-hidden mb-8 bg-gray-100">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-6 left-6 bg-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-text-dark">
                                        {post.category}
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <p className="text-xs font-black text-primary-blue uppercase tracking-widest">{post.date}</p>
                                    <h3 className="text-2xl font-black text-text-dark tracking-tight group-hover:text-primary-blue transition-colors leading-tight">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-500 font-medium leading-relaxed">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center gap-2 text-text-dark font-black text-xs uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                                        Read More <ArrowRight size={14} />
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </main>

            <MinimalFooter />
        </div>
    );
}
