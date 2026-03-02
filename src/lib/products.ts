export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  specs: { [key: string]: string };
}

export const products: Product[] = [
  {
    id: "micropack-mhp-black",
    name: "Micropack MHP Headphone Black",
    category: "Headphones",
    price: 349,
    originalPrice: 420,
    rating: 5,
    reviewsCount: 128,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000",
    description: "The Micropack Headphone offers a stereo PC headset with volume control, a flexible mic arm, and an adjustable headband. Premium sound quality for your daily needs.",
    isFeatured: true,
    isNewArrival: false,
    specs: {
      "Brand": "Micropack",
      "Model": "MHP-01",
      "Connectivity": "Wired/Wireless",
      "Battery": "Up to 20 hours"
    }
  },
  {
    id: "asus-w100-mouse",
    name: "ASUS W100 Optical Wireless Mouse",
    category: "Video Games",
    price: 129,
    rating: 4.8,
    reviewsCount: 85,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=800",
    description: "Precision optical tracking with long-lasting battery life. Ergonomic design for comfortable gaming sessions.",
    isFeatured: true,
    isNewArrival: false,
    specs: {
      "Type": "Optical",
      "DPI": "16000",
      "Buttons": "6 Programmable"
    }
  },
  {
    id: "logitech-h300-headset",
    name: "Logitech H300 STEREO Headset",
    category: "Headphones",
    price: 349,
    rating: 4.5,
    reviewsCount: 210,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=800",
    description: "Crystal clear stereo sound for calls and music. Noise-canceling microphone ensures you're heard clearly.",
    isFeatured: true,
    isNewArrival: false,
    specs: {
      "Sound": "Stereo",
      "Mic": "Noise-canceling",
      "Connector": "3.5mm Jack"
    }
  },
  {
    id: "fujifilm-x-t4",
    name: "Fujifilm X-T4 Mirrorless Camera",
    category: "Cameras",
    price: 1699,
    rating: 4.9,
    reviewsCount: 45,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800",
    description: "A powerful mirrorless camera for professionals and enthusiasts alike. 4K video recording and IBIS.",
    isFeatured: true,
    isNewArrival: true,
    specs: {
      "Sensor": "APS-C X-Trans CMOS 4",
      "Video": "4K 60p",
      "Resolution": "26.1MP"
    }
  },
  {
    id: "asus-m220-headphones",
    name: "Asus M220 Gaming Headphone",
    category: "Headphones",
    price: 249,
    rating: 4.7,
    reviewsCount: 92,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800",
    description: "Immersive audio with deep bass. Perfect for competitive gaming and media consumption.",
    isFeatured: true,
    isNewArrival: false,
    specs: {
      "Sound": "7.1 Surround",
      "RGB": "Aura Sync",
      "Connector": "USB-A"
    }
  },
  {
    id: "dahua-hac-eye-cam",
    name: "Dahua HAC-HD Eyeball CC Camera",
    category: "Cameras",
    price: 219,
    rating: 4.6,
    reviewsCount: 156,
    image: "https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=800",
    description: "High-definition security camera for indoor and outdoor monitoring. Night vision and motion detection included.",
    isFeatured: true,
    isNewArrival: false,
    specs: {
      "Resolution": "1080p",
      "Type": "Eyeball",
      "NightVision": "Up to 30m"
    }
  },
  {
    id: "asus-e203m-laptop",
    name: "Asus E203M Celeron 14.6\" HD Laptop",
    category: "Laptops",
    price: 1499,
    rating: 4.5,
    reviewsCount: 34,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800",
    description: "Lightweight and portable laptop for students and office work. Long battery life and sleek design.",
    isFeatured: true,
    isNewArrival: true,
    specs: {
      "Processor": "Intel Celeron",
      "RAM": "4GB",
      "Storage": "128GB eMMC"
    }
  },
  {
    id: "samsung-galaxy-note20",
    name: "Samsung Galaxy Note20 Ultra 5G",
    category: "Phones",
    price: 1099,
    rating: 4.9,
    reviewsCount: 890,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=800",
    description: "The ultimate power phone with S-Pen support. Stunning 120Hz display and professional camera system.",
    isFeatured: false,
    isNewArrival: true,
    specs: {
      "Display": "6.9\" Dynamic AMOLED",
      "Camera": "108MP Main",
      "Battery": "4500mAh"
    }
  },
  {
    id: "apple-watch-s8",
    name: "Apple Watch Series 8",
    category: "Watches",
    price: 399,
    rating: 4.8,
    reviewsCount: 1200,
    image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?q=80&w=800",
    description: "Advanced health features and cellular connectivity. Stay active and connected throughout the day.",
    isFeatured: false,
    isNewArrival: true,
    specs: {
      "Sensors": "ECG, Blood Oxygen",
      "Display": "Always-On Retina",
      "Water": "50m Resistant"
    }
  },
  {
    id: "sony-wh1000xm5",
    name: "Sony WH-1000XM5 Wireless Headphones",
    category: "Headphones",
    price: 399,
    rating: 4.9,
    reviewsCount: 450,
    image: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?q=80&w=800",
    description: "Industry-leading noise cancellation with two processors and eight microphones. Exceptional sound quality and call clarity.",
    isFeatured: false,
    isNewArrival: true,
    specs: {
      "Battery": "Up to 30 hours",
      "Noise-Canceling": "Industry-leading",
      "VoiceAssistant": "Built-in"
    }
  },
  {
    id: "canon-eos-r6",
    name: "Canon EOS R6 Mark II",
    category: "Cameras",
    price: 2499,
    rating: 4.8,
    reviewsCount: 320,
    image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?q=80&w=800",
    description: "High-performance full-frame mirrorless camera for capturing split-second action and cinematic video.",
    isFeatured: false,
    isNewArrival: true,
    specs: {
      "Sensor": "24.2MP Full-Frame",
      "AF": "Dual Pixel CMOS AF II",
      "Video": "4K 60p"
    }
  }
];

export const getProductsByCategory = (category: string) => 
  products.filter(p => p.category.toLowerCase() === category.toLowerCase());

export const getFeaturedProducts = () => products.filter(p => p.isFeatured);
export const getNewArrivals = () => products.filter(p => p.isNewArrival);
export const getProductById = (id: string) => products.find(p => p.id === id);
