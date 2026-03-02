import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/layout/Hero";
import { CategoryList } from "@/components/layout/CategoryList";
import { ProductGrid } from "@/components/product/ProductGrid";
import { NewArrivals } from "@/components/layout/NewArrivals";
import { getFeaturedProducts, getNewArrivals } from "@/lib/products";
import { MinimalFooter } from "@/components/layout/MinimalFooter";
import { BannerCarousel } from "@/components/layout/BannerCarousel";

export default function Home() {
  const featuredProducts = getFeaturedProducts();
  const allNewArrivals = getNewArrivals();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <CategoryList />

        <ProductGrid
          title="Featured Products"
          products={featuredProducts.slice(0, 8)}
        />

        <NewArrivals
          products={allNewArrivals}
        />

        <BannerCarousel />
      </main>

      <MinimalFooter />
    </div>
  );
}
