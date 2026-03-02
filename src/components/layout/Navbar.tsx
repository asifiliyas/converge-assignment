"use client";

import Link from "next/link";
import { Search, ShoppingCart, User, Heart, Menu, X, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { CartDrawer } from "../ui/CartDrawer";
import { WishlistDrawer } from "../ui/WishlistDrawer";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/lib/auth-hooks";

export function Navbar() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isWishlistOpen, setIsWishlistOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { cart, totalItems } = useCart();
    const { wishlistItems } = useWishlist();
    const { user, signOut } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Category", href: "/category" },
        { name: "About Us", href: "/about" },
        { name: "FAQ", href: "/faq" },
        { name: "Blog", href: "/blog" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <>
            <nav className={cn(
                "sticky top-0 z-[60] w-full transition-all duration-300 border-b bg-white",
                isScrolled ? "py-2 shadow-sm border-gray-50" : "py-5 border-transparent"
            )}>
                <div className="section-container flex items-center justify-between">

                    {/* Logo - Consistent wave icon */}
                    <Link href="/" className="flex items-center gap-2 group shrink-0">
                        <div className="w-10 h-10 flex items-center justify-center">
                            <svg width="34" height="24" viewBox="0 0 34 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary-blue">
                                <path d="M4 14C4 14 6.5 10 11 10C15.5 10 18.5 14 23 14C27.5 14 30 10 30 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M4 18C4 18 6.5 14 11 14C15.5 14 18.5 18 23 18C27.5 18 30 14 30 14" stroke="currentColor" strokeWidth="3" opacity="0.4" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M11 6C11 6 13 4 17 4C21 4 23 6 23 6" stroke="currentColor" strokeWidth="3" opacity="0.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <span className="text-xl font-black text-text-dark tracking-tighter electro-glow uppercase">ELECTRO</span>
                    </Link>

                    {/* Menu Items - Desktop */}
                    <div className="hidden lg:flex items-center gap-8 xl:gap-10">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        "text-sm font-semibold transition-all relative py-1",
                                        isActive ? "text-primary-blue" : "text-gray-500 hover:text-text-dark"
                                    )}
                                >
                                    {link.name}
                                    {isActive && (
                                        <motion.div
                                            layoutId="nav-underline"
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-blue rounded-full"
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Icons & Auth */}
                    <div className="flex items-center gap-1">
                        <button className="p-2 sm:p-3 text-gray-700 hover:bg-gray-50 rounded-full transition-all">
                            <Search size={20} strokeWidth={1.5} />
                        </button>

                        <button
                            onClick={() => setIsWishlistOpen(true)}
                            className="p-2 sm:p-3 text-gray-700 hover:bg-gray-50 rounded-full transition-all relative"
                        >
                            <Heart size={20} strokeWidth={1.5} />
                            {wishlistItems.length > 0 && (
                                <span className="absolute top-1 right-1 sm:top-2 sm:right-2 w-4 h-4 bg-pink-500 text-white text-[9px] font-black rounded-full flex items-center justify-center ring-2 ring-white">
                                    {wishlistItems.length}
                                </span>
                            )}
                        </button>

                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="p-2 sm:p-3 text-gray-700 hover:bg-gray-50 rounded-full transition-all relative"
                        >
                            <ShoppingCart size={20} strokeWidth={1.5} />
                            {totalItems > 0 && (
                                <span className="absolute top-1 right-1 sm:top-2 sm:right-2 w-4 h-4 bg-primary-blue text-white text-[9px] font-black rounded-full flex items-center justify-center ring-2 ring-white">
                                    {totalItems}
                                </span>
                            )}
                        </button>

                        <div className="h-6 w-px bg-gray-100 mx-1 sm:mx-2 hidden md:block" />

                        {/* Auth UI */}
                        {user ? (
                            <div className="hidden md:flex items-center gap-4 ml-2">
                                <span className="text-xs font-black text-text-dark uppercase tracking-wider bg-gray-50 px-3 py-2 rounded-lg">
                                    Welcome, {user.name}
                                </span>
                                <button
                                    onClick={signOut}
                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                    title="Logout"
                                >
                                    <LogOut size={18} />
                                </button>
                            </div>
                        ) : (
                            <div className="hidden md:flex items-center gap-2 ml-2">
                                <Link href="/auth/signin" className="text-[11px] font-black uppercase tracking-wider bg-text-dark text-white px-6 py-2.5 rounded-[6px] hover:bg-primary-blue transition-all shadow-lg shadow-gray-100">Login</Link>
                            </div>
                        )}

                        {/* Account icon (Mobile/Small Tablet) */}
                        <Link href="/auth/signin" className="flex md:hidden items-center justify-center p-2 text-gray-700">
                            <User size={20} strokeWidth={1.5} />
                        </Link>

                        {/* Mobile Menu Trigger */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 text-gray-700 ml-1"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden fixed inset-0 top-[70px] bg-white z-[70] flex flex-col p-8 gap-1 animate-in slide-in-from-top duration-300 overflow-y-auto">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        "text-xl font-black py-4 border-b border-gray-50 transition-colors",
                                        isActive ? "text-primary-blue" : "text-text-dark"
                                    )}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}

                        <div className="mt-auto pb-10 flex flex-col gap-4">
                            {user ? (
                                <>
                                    <div className="bg-gray-50 p-4 rounded-xl">
                                        <p className="text-xs font-bold text-gray-400 uppercase mb-1">Logged in as</p>
                                        <p className="font-black text-text-dark">{user.name}</p>
                                    </div>
                                    <button
                                        onClick={signOut}
                                        className="bg-red-50 text-red-600 w-full h-14 rounded-xl flex items-center justify-center font-black"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link href="/auth/signin" className="bg-primary-blue text-white w-full h-14 rounded-xl flex items-center justify-center font-black" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </nav>

            <CartDrawer
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                items={cart}
            />
            <WishlistDrawer
                isOpen={isWishlistOpen}
                onClose={() => setIsWishlistOpen(false)}
                items={wishlistItems}
            />
        </>
    );
}
