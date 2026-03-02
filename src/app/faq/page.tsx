"use client";

import { Navbar } from "@/components/layout/Navbar";
import { MinimalFooter } from "@/components/layout/MinimalFooter";
import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
    {
        question: "How long does the shipping take?",
        answer: "We offer express shipping globally. Domestic orders typically arrive within 2-3 business days, while international shipping takes 5-7 business days depending on your location."
    },
    {
        question: "What is your return policy?",
        answer: "Every purchase from Electro comes with a 30-day, no-questions-asked return policy. If you're not 100% satisfied, we'll take it back."
    },
    {
        question: "Do products come with a warranty?",
        answer: "Yes, all our electronic products come with a minimum 1-year official brand warranty. Some premium items include an extended 2-year Electro Care plan."
    },
    {
        question: "How can I track my order?",
        answer: "Once your order is shipped, you will receive an email with a tracking number and a link to track your package in real-time."
    }
];

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Navbar />

            <main className="flex-grow pt-20 pb-32">
                <div className="section-container max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-20"
                    >
                        <h1 className="text-5xl font-black text-text-dark mb-6 tracking-tighter uppercase">Support & FAQ</h1>
                        <p className="text-lg text-gray-400 font-bold uppercase tracking-widest">Everything you need to know about Electro.</p>
                    </motion.div>

                    <div className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <div
                                key={idx}
                                className="border-2 border-gray-50 rounded-[32px] overflow-hidden transition-all duration-300"
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                    className="w-full flex items-center justify-between p-8 text-left hover:bg-gray-50 transition-colors"
                                >
                                    <span className="text-xl font-black text-text-dark">{faq.question}</span>
                                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                                        {openIndex === idx ? <Minus size={20} /> : <Plus size={20} />}
                                    </div>
                                </button>
                                <motion.div
                                    initial={false}
                                    animate={{ height: openIndex === idx ? "auto" : 0, opacity: openIndex === idx ? 1 : 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="p-8 pt-0 text-gray-500 font-medium leading-relaxed text-lg">
                                        {faq.answer}
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <MinimalFooter />
        </div>
    );
}
