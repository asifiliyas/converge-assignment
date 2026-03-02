"use client";

import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    items: (Product & { quantity: number })[];
}

export function CartDrawer({ isOpen, onClose, items }: CartDrawerProps) {
    const { removeFromCart, updateQuantity, subtotal } = useCart();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-white">
                            <div className="flex items-center gap-2">
                                <ShoppingBag className="text-primary-blue" />
                                <h2 className="text-xl font-black text-text-dark">Your Bag ({items.length})</h2>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-grow overflow-y-auto p-8 flex flex-col gap-6">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center gap-6">
                                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
                                        <ShoppingBag size={40} className="text-gray-300" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold">Your bag is empty</h3>
                                        <p className="text-sm text-gray-500 mt-1 px-10">Time to fill it with some premium tech gadgets!</p>
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="bg-primary-blue text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-100"
                                    >
                                        Start Shopping
                                    </button>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <div key={item.id} className="flex gap-4 group">
                                        <div className="relative w-20 h-20 bg-gray-50 rounded-2xl p-2 shrink-0 group-hover:bg-white border border-transparent group-hover:border-gray-100 transition-all">
                                            <Image src={item.image} alt={item.name} fill className="object-contain" />
                                        </div>
                                        <div className="flex-grow">
                                            <h4 className="font-bold text-sm text-gray-800 line-clamp-1">{item.name}</h4>
                                            <p className="text-xs text-gray-400 mb-2">{item.category}</p>
                                            <div className="flex items-center justify-between">
                                                <span className="font-black text-primary-blue">{formatPrice(item.price)}</span>
                                                <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-2 py-1">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="text-xs font-bold hover:text-primary-blue w-5 h-5 flex items-center justify-center"
                                                    >-</button>
                                                    <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="text-xs font-bold hover:text-primary-blue w-5 h-5 flex items-center justify-center"
                                                    >+</button>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-gray-300 hover:text-red-500 transition-colors self-start pt-2"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="p-8 border-t border-gray-100 bg-white space-y-4 shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.1)]">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-gray-500 font-medium">Subtotal</span>
                                    <span className="text-2xl font-black text-text-dark">{formatPrice(subtotal)}</span>
                                </div>
                                <button className="w-full bg-primary-blue text-white h-14 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all shadow-xl shadow-blue-200 group">
                                    Checkout Now
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button
                                    onClick={onClose}
                                    className="w-full text-center text-sm font-bold text-gray-400 hover:text-primary-blue transition-all"
                                >
                                    Continue Shopping
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
