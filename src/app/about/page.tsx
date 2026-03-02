import { Navbar } from "@/components/layout/Navbar";
import { MinimalFooter } from "@/components/layout/MinimalFooter";
import { Shield, Users, Globe, Zap } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Navbar />

            <main className="flex-grow pt-20 pb-32">
                <div className="section-container">
                    {/* Hero Section */}
                    <div className="max-w-3xl mx-auto text-center mb-24">
                        <h1 className="text-5xl font-black text-text-dark mb-6">Redefining <span className="text-primary-blue">Electro-Shopping</span> for Everyone.</h1>
                        <p className="text-xl text-gray-500 leading-relaxed">
                            Electro was born from a simple idea: to make premium electronics accessible and enjoyable. We curate the best tech so you can focus on innovation.
                        </p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-32">
                        {[
                            { label: "Founded", value: "2015" },
                            { label: "Daily Users", value: "50K+" },
                            { label: "Products", value: "10K+" },
                            { label: "Support", value: "24/7" },
                        ].map((stat) => (
                            <div key={stat.label} className="bg-gray-50 rounded-[32px] p-10 text-center hover:bg-white hover:shadow-premium transition-all duration-500">
                                <div className="text-3xl font-black text-primary-blue mb-2">{stat.value}</div>
                                <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative aspect-video rounded-[40px] overflow-hidden bg-gray-100 p-12">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/20 to-pink-500/20 mix-blend-overlay" />
                            <div className="relative z-10 h-full flex items-center justify-center">
                                <Zap size={120} className="text-primary-blue/20 rotate-12" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-10">
                            <h2 className="text-4xl font-extrabold text-text-dark tracking-tight">Why Choose <span className="text-primary-blue">Electro?</span></h2>

                            <div className="space-y-8">
                                {[
                                    { title: "Premium Selection", desc: "Every product is hand-picked by our tech enthusiasts for quality and performance.", icon: Shield },
                                    { title: "Global Community", desc: "Join over 500,000 tech lovers worldwide who trust Electro for their daily needs.", icon: Globe },
                                    { title: "Customer Obsession", desc: "Our support team is available 24/7 to solve any issue you might face.", icon: Users },
                                ].map((item) => (
                                    <div key={item.title} className="flex gap-6 group">
                                        <div className="w-14 h-14 bg-blue-50 text-primary-blue rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary-blue group-hover:text-white transition-all">
                                            <item.icon size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-xl text-text-dark mb-1">{item.title}</h4>
                                            <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <MinimalFooter />
        </div>
    );
}


