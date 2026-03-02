"use client";

import { ShoppingCart } from "lucide-react";
import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";

export function AddToCartButton({ product }: { product: Product }) {
    const { addToCart } = useCart();

    return (
        <button
            onClick={() => addToCart(product)}
            className="flex-grow bg-primary-blue text-white h-16 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-blue-600 transition-all shadow-xl shadow-blue-200 hover:scale-[1.02] active:scale-95 px-8"
        >
            <ShoppingCart size={24} />
            Add to Cart
        </button>
    );
}
