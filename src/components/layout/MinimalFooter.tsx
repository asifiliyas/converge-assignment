import Link from "next/link";
import { Twitter, Instagram, Github, Linkedin } from "lucide-react";

export function MinimalFooter() {
    return (
        <footer className="bg-white border-t border-gray-50 py-12 mt-10">
            <div className="section-container flex flex-col md:flex-row items-center justify-between gap-8">

                {/* Minimal Identity */}
                <div className="flex flex-col items-center md:items-start gap-4">
                    <Link href="/" className="flex items-center gap-2 group shrink-0">
                        <div className="w-8 h-8 flex items-center justify-center">
                            <svg width="24" height="18" viewBox="0 0 34 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary-blue transition-transform group-hover:scale-110 duration-500">
                                <path d="M4 14C4 14 6.5 10 11 10C15.5 10 18.5 14 23 14C27.5 14 30 10 30 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M4 18C4 18 6.5 14 11 14C15.5 14 18.5 18 23 18C27.5 18 30 14 30 14" stroke="currentColor" strokeWidth="3" opacity="0.4" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M11 6C11 6 13 4 17 4C21 4 23 6 23 6" stroke="currentColor" strokeWidth="3" opacity="0.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <span className="text-sm font-black text-text-dark electro-glow tracking-tighter uppercase">ELECTRO</span>
                    </Link>
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                        Premium Tech Experience — © 2026
                    </p>
                </div>

                {/* Global Links - High Quality Slim Layout */}
                <nav className="flex items-center gap-x-10">
                    <Link href="/about" className="text-xs font-black text-gray-400 hover:text-text-dark transition-colors uppercase tracking-widest">About</Link>
                    <Link href="/faq" className="text-xs font-black text-gray-400 hover:text-text-dark transition-colors uppercase tracking-widest">Support</Link>
                    <Link href="/blog" className="text-xs font-black text-gray-400 hover:text-text-dark transition-colors uppercase tracking-widest">Blog</Link>
                    <Link href="/contact" className="text-xs font-black text-gray-400 hover:text-text-dark transition-colors uppercase tracking-widest">Contact</Link>
                </nav>

                {/* Socials - Slim & Uniform */}
                <div className="flex items-center gap-6">
                    <Link href="#" className="text-gray-300 hover:text-primary-blue transition-colors"><Twitter size={18} /></Link>
                    <Link href="#" className="text-gray-300 hover:text-pink-500 transition-colors"><Instagram size={18} /></Link>
                    <Link href="#" className="text-gray-300 hover:text-text-dark transition-colors"><Github size={18} /></Link>
                    <Link href="#" className="text-gray-300 hover:text-blue-700 transition-colors"><Linkedin size={18} /></Link>
                </div>

            </div>
        </footer>
    );
}
