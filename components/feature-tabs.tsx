"use client";

import Image, { StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Globe,
  Phone,
  MessageSquare,
  MessageCircle,
  Users,
  Handshake,
  Sparkles
} from "lucide-react";

import AnimatedButton from "./animated-button";

import image1 from "@/assets/image-1.png";
import image2 from "@/assets/image-2.png";

interface TabItem {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  icon: React.ElementType;
}

const features: TabItem[] = [
  {
    image: image1,
    id: "website",
    icon: Globe,
    title: "AI Website Agent",
    description:
      "Instantly answer your customers' questions with an agent trained on your website and company knowledge. Add it to your website in minutes."
  },
  {
    image: image2,
    id: "phone",
    icon: Phone,
    title: "AI Phone Agent",
    description:
      "Handle customer calls 24/7 with an intelligent voice agent. Reduce wait times and provide consistent, accurate responses to every caller."
  },
  {
    image: image1,
    id: "messaging",
    icon: MessageSquare,
    title: "AI Messaging Agent",
    description:
      "Connect with customers on SMS, WhatsApp, and other messaging platforms. Automate responses while maintaining a personal touch."
  },
  {
    image: image2,
    id: "commenting",
    icon: MessageCircle,
    title: "AI Commenting Agent",
    description:
      "Automatically respond to comments on your social media posts. Keep your audience engaged and build community without the manual effort."
  },
  {
    image: image1,
    id: "leads",
    icon: Users,
    title: "Automated Lead Collection",
    description:
      "Capture and qualify leads automatically. Your AI agent asks the right questions and collects contact information seamlessly."
  },
  {
    image: image2,
    id: "handoff",
    icon: Handshake,
    title: "Seamless Human Hand-off",
    description:
      "When conversations need a human touch, smoothly transfer to your team. Full context is preserved for a seamless experience."
  },
  {
    image: image1,
    id: "recommendations",
    icon: Sparkles,
    title: "Smart Product Recommendations",
    description:
      "Boost sales with AI-powered product suggestions. Your agent learns customer preferences and recommends the perfect products."
  }
];

function TabContent({ tab }: { tab: TabItem }) {
  return (
    <div
      key={tab.id}
      className="flex flex-col h-full flex-1 gap-8 md:flex-row md:items-center md:gap-16 p-8 md:p-12">
      <div className="flex flex-col justify-center max-w-md">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-semibold text-black mb-2">
          {tab.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-slate-500 text-sm leading-relaxed mb-6">
          {tab.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex justify-start">
          <AnimatedButton />
        </motion.div>
      </div>

      <div className="flex flex-col justify-center max-w-sm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex">
          <Image src={tab.image} alt={tab.title} className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </div>
  );
}

export function FeatureTabs() {
  const [activeTab, setActiveTab] = useState(features[0].id);

  const currentTab = features.find((tab) => tab.id === activeTab) ?? features[0];

  useEffect(() => {
    const timeInterval = setInterval(() => {
      const nextTab = (prev: string) => {
        const currentIndex = features.findIndex((tab) => tab.id === prev);
        return features[currentIndex + 1]?.id ?? features[0].id;
      };

      setActiveTab(nextTab(activeTab));
    }, 3000);

    return () => clearInterval(timeInterval);
  }, [activeTab]);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-12">
      <div className="lg:flex lg:flex-row">
        <nav className="shrink-0 p-4 lg:w-80 lg:p-6 self-center">
          <ul className="flex gap-1 lg:flex-col lg:gap-3 overflow-auto">
            {features.map((feature) => {
              const Icon = feature.icon;
              const isActive = activeTab === feature.id;

              return (
                <li key={feature.id} className="shrink-0">
                  <button
                    onClick={() => setActiveTab(feature.id)}
                    className={`relative w-full flex items-center gap-2 p-3 rounded-full text-left cursor-pointer ${
                      isActive ? "bg-white text-black shadow" : "text-[rgb(100, 113, 126)]"
                    }`}>
                    <Icon className="relative z-10 size-4 shrink-0" />
                    <span className="relative z-10 text-xs font-medium">{feature.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex-1 min-h-[500px] bg-white rounded-3xl overflow-hidden border border-zinc-100">
          <AnimatePresence mode="wait">
            <TabContent key={currentTab.id} tab={currentTab} />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
