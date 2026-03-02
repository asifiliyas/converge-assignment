"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Heart, Eye } from "lucide-react";
import { Product } from "@/lib/products";
import { formatPrice, cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface ProductCardProps {
    product: Product;
    className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const isFavorite = isInWishlist(product.id);

    return (
        <div className={cn(
            "group flex flex-col bg-white rounded-[6px] p-1 border border-gray-50 hover:border-transparent transition-all duration-500 hover:shadow-2xl hover:shadow-gray-100",
            className
        )}>
            {/* Image Container */}
            <Link
                href={`/product/${product.id}`}
                className="relative aspect-square w-full bg-gray-50 rounded-xl overflow-hidden mb-8 flex items-center justify-center p-8 group-hover:bg-white transition-colors duration-500"
            >
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain transition-transform duration-700 group-hover:scale-110"
                />
            </Link>

            {/* Actions Section - Always visible on mobile, hover on desktop */}
            <div className="flex items-center gap-2 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 transform md:translate-y-2 md:group-hover:translate-y-0 opacity-100 translate-y-0 mb-6">
                <button
                    onClick={() => addToCart(product)}
                    className="flex-grow h-12 bg-primary-blue text-white rounded-[6px] font-semibold text-[12px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-blue-100"
                >
                    <ShoppingCart size={14} />
                    Add To Cart
                </button>
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => isFavorite ? removeFromWishlist(product.id) : addToWishlist(product)}
                        className={cn(
                            "w-11 h-11 bg-gray-50 rounded-[6px] flex items-center justify-center transition-all",
                            isFavorite ? "text-red-500 bg-red-50" : "text-gray-400 hover:text-red-500 hover:bg-red-50"
                        )}
                    >
                        <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
                    </button>
                    <button className="w-11 h-11 bg-gray-50 text-gray-400 rounded-[6px] flex items-center justify-center hover:text-primary-blue hover:bg-blue-50 transition-all">
                        <Eye size={16} />
                    </button>
                </div>
            </div>

            {/* Product Info - Order: Name -> Stars -> Price */}
            <div className="flex flex-col gap-2 mb-6">
                <Link href={`/product/${product.id}`}>
                    <h3 className="text-lg font-semibold text-text-dark hover:text-primary-blue transition-colors line-clamp-1 tracking-tight">
                        {product.name}
                    </h3>
                </Link>

                <div className="flex items-center gap-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" className="stroke-none" />
                    ))}
                    <span className="text-[9px] font-black text-gray-300 ml-1 uppercase">({product.reviewsCount})</span>
                </div>

                <div className="flex items-center justify-between">
                    <span className="text-xl font-semibold text-text-dark tracking-tighter">
                        {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                        <span className="text-xs font-bold text-gray-300 line-through">
                            {formatPrice(product.originalPrice)}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
