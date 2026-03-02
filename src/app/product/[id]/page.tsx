import { Navbar } from "@/components/layout/Navbar";
import { getProductById, getFeaturedProducts } from "@/lib/products";
import { formatPrice, cn } from "@/lib/utils";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Star, ShoppingCart, Heart, Shield, Truck, RotateCcw } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { AddToCartButton } from "@/components/product/AddToCartButton";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: PageProps) {
    const { id } = await params;
    const product = getProductById(id);

    if (!product) {
        notFound();
    }

    const relatedProducts = getFeaturedProducts().filter(p => p.id !== id).slice(0, 4);

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Navbar />

            <main className="flex-grow pt-10 pb-20">
                <div className="section-container">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-10">
                        <a href="/" className="hover:text-primary-blue">Home</a>
                        <span>/</span>
                        <a href="/category" className="hover:text-primary-blue">{product.category}</a>
                        <span>/</span>
                        <span className="text-text-dark font-medium">{product.name}</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Gallery Section */}
                        <div className="flex flex-col gap-6">
                            <div className="relative aspect-square w-full bg-gray-50 rounded-[40px] overflow-hidden p-12 flex items-center justify-center group shadow-sm border border-gray-100">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain transform hover:scale-110 transition-transform duration-700"
                                    priority
                                />
                            </div>

                            <div className="grid grid-cols-4 gap-4">
                                {[...Array(4)].map((_, i) => (
                                    <div key={i} className="aspect-square bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden p-2 hover:border-primary-blue transition-all cursor-pointer">
                                        <Image
                                            src={product.image}
                                            alt={`${product.name} thumb ${i}`}
                                            width={100}
                                            height={100}
                                            className="object-contain w-full h-full opacity-60 hover:opacity-100 transition-opacity"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Info Section */}
                        <div className="flex flex-col">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex gap-0.5 text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i < Math.floor(product.rating) ? "stroke-none" : "stroke-gray-300"} />
                                    ))}
                                </div>
                                <span className="text-sm font-semibold text-gray-500">
                                    {product.rating} / 5.0 ({product.reviewsCount} Reviews)
                                </span>
                                <span className="ml-auto px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-full uppercase tracking-wider">
                                    In Stock
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-6 leading-tight">
                                {product.name}
                            </h1>

                            <div className="flex items-baseline gap-4 mb-8">
                                <span className="text-5xl font-black text-primary-blue">
                                    {formatPrice(product.price)}
                                </span>
                                {product.originalPrice && (
                                    <span className="text-2xl text-gray-400 line-through">
                                        {formatPrice(product.originalPrice)}
                                    </span>
                                )}
                                <span className="px-3 py-1 bg-primary-blue/10 text-primary-blue text-sm font-bold rounded-lg ml-2">
                                    SAVE 15%
                                </span>
                            </div>

                            <p className="text-lg text-text-muted leading-relaxed mb-10 border-b border-gray-100 pb-10">
                                {product.description}
                            </p>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 mb-10">
                                <AddToCartButton product={product} />
                                <button className="w-16 h-16 border border-gray-200 rounded-2xl flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all">
                                    <Heart size={24} />
                                </button>
                            </div>

                            {/* Service Features */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
                                <div className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 bg-blue-50 text-primary-blue rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary-blue group-hover:text-white transition-all">
                                        <Truck size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm">Free Delivery</h4>
                                        <p className="text-xs text-gray-500">Orders over $500</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 bg-blue-50 text-primary-blue rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary-blue group-hover:text-white transition-all">
                                        <Shield size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm">1 Year Warranty</h4>
                                        <p className="text-xs text-gray-500">Official Brand Warranty</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 bg-blue-50 text-primary-blue rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary-blue group-hover:text-white transition-all">
                                        <RotateCcw size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm">30 Days Return</h4>
                                        <p className="text-xs text-gray-500">No questions asked</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Specs Table */}
                    <div className="mt-20">
                        <h2 className="text-2xl font-bold text-text-dark mb-8">Technical Specifications</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border border-gray-100 rounded-[32px] overflow-hidden shadow-sm">
                            {Object.entries(product.specs).map(([key, value], idx) => (
                                <div key={key} className={cn(
                                    "flex items-center justify-between p-6",
                                    idx % 4 === 0 || idx % 4 === 1 ? "bg-gray-50/50" : "bg-white",
                                    idx % 4 !== 0 && idx % 4 !== 1 && "border-t md:border-t-0 border-gray-100"
                                )}>
                                    <span className="font-semibold text-gray-500">{key}</span>
                                    <span className="font-bold text-text-dark">{value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                <div className="mt-20 bg-gray-50/30">
                    <ProductGrid title="You May Also Like" products={relatedProducts} />
                </div>
            </main>
        </div>
    );
}
