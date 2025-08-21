// components/WhyChooseUs.jsx
"use client";
import { Bot, Zap, Shield, Globe, Search } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Bot className="text-indigo-500 w-10 h-10" />,
      title: "AI-Powered Search",
      desc: "Find properties smarter with voice search & AI suggestions tailored to your needs.",
    },
    {
      icon: <Zap className="text-yellow-500 w-10 h-10" />,
      title: "Instant Results",
      desc: "Lightning-fast property recommendations with real-time market updates.",
    },
    {
      icon: <Shield className="text-green-500 w-10 h-10" />,
      title: "Verified Listings",
      desc: "Only genuine, verified properties to ensure trust and transparency.",
    },
    {
      icon: <Globe className="text-blue-500 w-10 h-10" />,
      title: "Global Access",
      desc: "Search, buy, and invest in properties across multiple cities and countries.",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900 flex items-center justify-center gap-2">
          <Search className="w-8 h-8 text-indigo-600" />
          Why Choose <span className="text-indigo-600">Our Platform?</span>
        </h2>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl shadow-lg bg-white hover:shadow-xl transition duration-300 flex flex-col items-center"
            >
              <div className="p-3 rounded-full bg-indigo-50/50">
                {feature.icon}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-800">
                {feature.title}
              </h3>
              <p className="mt-3 text-gray-600 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}