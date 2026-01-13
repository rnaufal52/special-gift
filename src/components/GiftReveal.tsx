"use client";

import { motion } from "framer-motion";
import { COUPONS } from "@/lib/constants";
import CouponCard from "./CouponCard";
import confetti from "canvas-confetti";
import { useEffect, useState } from "react";

export default function GiftReveal() {
  // Initialize with empty array to avoid hydration mismatch, then load from local storage
  const [redeemedIds, setRedeemedIds] = useState<number[]>([]);

  useEffect(() => {
    // Load redeemed state from local storage on mount
    const saved = localStorage.getItem("redeemedCoupons");
    if (saved) {
      try {
        setRedeemedIds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse redeemed coupons", e);
      }
    }

    // Trigger confetti on mount
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ec4899', '#f472b6', '#fbcfe8']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ec4899', '#f472b6', '#fbcfe8']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  const handleRedeem = (id: number) => {
    // 1. Update State
    const newRedeemedIds = [...redeemedIds, id];
    setRedeemedIds(newRedeemedIds);
    
    // 2. Persist to Local Storage
    localStorage.setItem("redeemedCoupons", JSON.stringify(newRedeemedIds));

    // 3. Mini confetti for single redemption
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#22c55e', '#86efac'] // Green theme for success
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto text-center px-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h1 className="text-4xl font-bold text-pink-600 mb-2">Yeay! Kamu Berhasil! 🎉</h1>
        <p className="text-gray-600 text-lg">Ini hadiah spesial buat kamu. Gunakan dengan bijak ya! ❤️</p>
      </motion.div>

      <div className="flex flex-col gap-6">
        {COUPONS.map((coupon, index) => (
          <CouponCard 
            key={coupon.id} 
            coupon={coupon} 
            index={index}
            isRedeemed={redeemedIds.includes(coupon.id)}
            onRedeem={() => handleRedeem(coupon.id)}
          />
        ))}
      </div>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="mt-12 text-sm text-pink-400 font-medium bg-pink-50 inline-block px-4 py-2 rounded-full"
      >
        *Screenshot layar ini sebagai bukti coupon kamu!
      </motion.p>
    </div>
  );
}
