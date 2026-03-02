"use client";

import React from "react";
import { X, ShoppingBag, Trash2, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/lib/products";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

interface WishlistDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    items: Product[];
}

export function WishlistDrawer({ isOpen, onClose, items }: WishlistDrawerProps) {
    const { removeFromWishlist, clearWishlist } = useWishlist();
    const { addToCart } = useCart();

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] overflow-hidden">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="absolute inset-y-0 right-0 max-w-full flex">
                <div className="w-screen max-w-md bg-white shadow-2xl animate-in slide-in-from-right duration-500">
                    <div className="h-full flex flex-col p-8">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-10 pb-6 border-b border-gray-50">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-pink-50 rounded-xl flex items-center justify-center text-[#FF3B6B]">
                                    <Heart size={20} fill="currentColor" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-black text-text-dark tracking-tight uppercase">My Wishlist</h2>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{items.length} artifacts saved</p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-10 h-10 border border-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-all"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* List */}
                        <div className="flex-grow overflow-y-auto pr-2 scrollbar-hide py-4">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-6">
                                    <div className="w-24 h-24 bg-gray-50 rounded-[40px] flex items-center justify-center text-gray-200">
                                        <Heart size={48} strokeWidth={1} />
                                    </div>
                                    <div className="space-y-2">
                                        <p className="font-black text-text-dark uppercase tracking-widest">Wishlist is Empty</p>
                                        <p className="text-gray-400 font-bold text-sm">Save your favorite tech pieces here for later selection.</p>
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="bg-primary-blue text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-100"
                                    >
                                        Go Shopping
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {items.map((item) => (
                                        <div key={item.id} className="group relative flex items-center gap-6 p-4 rounded-2xl border border-gray-50 hover:border-transparent hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 bg-white">
                                            <div className="relative w-24 h-24 bg-gray-50 rounded-xl overflow-hidden p-4 shrink-0 transition-colors group-hover:bg-white">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>

                                            <div className="flex-grow min-w-0">
                                                <Link href={`/product/${item.id}`} onClick={onClose}>
                                                    <h3 className="font-black text-text-dark hover:text-primary-blue transition-colors line-clamp-1 truncate uppercase text-sm tracking-tight mb-1">{item.name}</h3>
                                                </Link>
                                                <p className="text-lg font-black text-primary-blue tracking-tighter mb-4">{formatPrice(item.price)}</p>

                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => {
                                                            addToCart(item);
                                                            removeFromWishlist(item.id);
                                                        }}
                                                        className="flex-grow h-10 bg-text-dark text-white rounded-lg font-black text-[9px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black transition-all"
                                                    >
                                                        <ShoppingBag size={14} /> Add to Cart
                                                    </button>
                                                    <button
                                                        onClick={() => removeFromWishlist(item.id)}
                                                        className="w-10 h-10 bg-gray-50 text-gray-400 rounded-lg flex items-center justify-center hover:text-red-500 hover:bg-red-50 transition-all"
                                                        title="Remove from wishlist"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="pt-8 mt-6 border-t border-gray-50">
                                <button
                                    onClick={clearWishlist}
                                    className="w-full h-14 border border-gray-100 rounded-xl text-gray-400 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gray-50 transition-all"
                                >
                                    <Trash2 size={16} /> Clear All
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
