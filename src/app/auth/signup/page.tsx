"use client";

import Link from "next/link";
import { Mail, Lock, ArrowRight, User } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-hooks";
import { useState } from "react";

export default function SignUpPage() {
    const { signUp } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        signUp(name, email);
    };

    return (
        <div className="min-h-screen bg-[#FDF6F6] flex items-center justify-center p-6 font-sans">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md bg-white rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] p-10 md:p-14"
            >
                <div className="flex flex-col items-center gap-4 mb-10 text-center">
                    <Link href="/" className="flex items-center gap-2 group mb-2 hover:scale-105 transition-transform">
                        <div className="w-10 h-10 flex items-center justify-center">
                            <svg width="34" height="24" viewBox="0 0 34 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary-blue">
                                <path d="M4 14C4 14 6.5 10 11 10C15.5 10 18.5 14 23 14C27.5 14 30 10 30 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M4 18C4 18 6.5 14 11 14C15.5 14 18.5 18 23 18C27.5 18 30 14 30 14" stroke="currentColor" strokeWidth="3" opacity="0.4" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M11 6C11 6 13 4 17 4C21 4 23 6 23 6" stroke="currentColor" strokeWidth="3" opacity="0.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <span className="text-2xl font-black text-text-dark electro-glow tracking-tighter uppercase">ELECTRO</span>
                    </Link>
                    <h1 className="text-3xl font-black text-text-dark tracking-tight">Register</h1>
                    <p className="text-sm font-bold text-gray-400">Join the premium tech movement.</p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="relative group">
                        <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary-blue transition-colors" size={18} />
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Full name"
                            className="w-full h-14 pl-12 pr-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-primary-blue/10 focus:ring-4 focus:ring-primary-blue/5 transition-all outline-none"
                        />
                    </div>
                    <div className="relative group">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary-blue transition-colors" size={18} />
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email address"
                            className="w-full h-14 pl-12 pr-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-primary-blue/10 focus:ring-4 focus:ring-primary-blue/5 transition-all outline-none"
                        />
                    </div>
                    <div className="relative group">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary-blue transition-colors" size={18} />
                        <input
                            type="password"
                            required
                            placeholder="Create password"
                            className="w-full h-14 pl-12 pr-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-primary-blue/10 focus:ring-4 focus:ring-primary-blue/5 transition-all outline-none"
                        />
                    </div>

                    <button type="submit" className="w-full h-16 bg-text-dark text-white rounded-[24px] font-black tracking-tight text-lg mt-8 flex items-center justify-center gap-3 hover:bg-black hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-gray-200 group">
                        Create My Account
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="mt-10 text-center flex flex-col gap-4">
                    <p className="text-sm font-bold text-gray-400">
                        Already a member? <Link href="/auth/signin" className="text-primary-blue hover:underline transition-colors">Sign In</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
