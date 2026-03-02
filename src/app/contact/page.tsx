"use client";

import { Navbar } from "@/components/layout/Navbar";
import { MinimalFooter } from "@/components/layout/MinimalFooter";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />

            <main className="flex-grow pt-10 pb-20">
                <div className="section-container">
                    <div className="max-w-5xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

                            {/* Info Side */}
                            <div>
                                <motion.h1
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-5xl font-black text-text-dark tracking-tighter mb-8"
                                >
                                    Get In Touch
                                </motion.h1>
                                <p className="text-gray-500 font-medium text-lg leading-relaxed mb-12">
                                    Have a question about a product or need technical support?
                                    Our team is here to help you experience the future of tech.
                                </p>

                                <div className="space-y-8">
                                    <div className="flex items-center gap-6">
                                        <div className="w-14 h-14 bg-blue-50 text-primary-blue rounded-2xl flex items-center justify-center">
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Email Us</p>
                                            <p className="font-bold text-text-dark">support@electro.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="w-14 h-14 bg-pink-50 text-pink-500 rounded-2xl flex items-center justify-center">
                                            <Phone size={24} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Call Us</p>
                                            <p className="font-bold text-text-dark">+1 (555) 000-TECH</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="w-14 h-14 bg-gray-50 text-text-dark rounded-2xl flex items-center justify-center">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Office</p>
                                            <p className="font-bold text-text-dark">Silicon Valley, CA, USA</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Form Side */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white p-10 rounded-[40px] shadow-2xl shadow-gray-100 border border-gray-50"
                            >
                                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-text-dark uppercase tracking-widest">Full Name</label>
                                        <input type="text" className="w-full h-14 bg-gray-50 border-2 border-transparent rounded-2xl px-6 font-bold focus:bg-white focus:border-primary-blue/10 outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-text-dark uppercase tracking-widest">Email Address</label>
                                        <input type="email" className="w-full h-14 bg-gray-50 border-2 border-transparent rounded-2xl px-6 font-bold focus:bg-white focus:border-primary-blue/10 outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-text-dark uppercase tracking-widest">Message</label>
                                        <textarea className="w-full h-40 bg-gray-50 border-2 border-transparent rounded-2xl p-6 font-bold focus:bg-white focus:border-primary-blue/10 outline-none transition-all resize-none" />
                                    </div>
                                    <button className="w-full h-16 bg-text-dark text-white rounded-[6px] font-semibold flex items-center justify-center gap-3 hover:bg-primary-blue hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-gray-100">
                                        Send Message
                                        <Send size={20} />
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </main>

            <MinimalFooter />
        </div>
    );
}
