"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Utensils, Heart, Star, CheckCircle, Ticket } from "lucide-react";

const icons = {
  Utensils,
  Heart,
  Star,
  CheckCircle,
};

interface CouponProps {
  coupon: {
    id: number;
    title: string;
    description: string;
    icon: string;
    color: string;
  };
  index: number;
  isRedeemed: boolean;
  onRedeem: () => void;
}

export default function CouponCard({ coupon, index, isRedeemed, onRedeem }: CouponProps) {
  const Icon = icons[coupon.icon as keyof typeof icons] || Star;

  return (
    <div className={`relative w-full max-w-xl mx-auto mb-4 ${isRedeemed ? 'z-0' : 'z-10'}`}>
        <div className="flex w-full items-stretch min-h-[10rem] filter drop-shadow-md">
            {/* STUB (Left Side) */}
            <div className={`w-24 md:w-32 flex-shrink-0 flex flex-col items-center justify-center border-r-2 border-dashed border-gray-300 rounded-l-2xl relative overflow-hidden ${isRedeemed ? "bg-gray-200" : "bg-white"}`}>
                <div className={`p-2 md:p-3 rounded-full mb-2 ${isRedeemed ? "bg-gray-300 text-gray-500" : coupon.color}`}>
                    <Icon size={24} className="md:w-7 md:h-7" />
                </div>
                <span className="text-[10px] md:text-xs font-bold text-gray-400 rotate-90 absolute right-1 top-1/2 -translate-y-1/2 whitespace-nowrap">
                    COUPON #{coupon.id}
                </span>
                
                {/* Decorative notches for perforation look */}
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-gray-50 rounded-full" />
                <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-gray-50 rounded-full" />
            </div>

            {/* MAIN BODY (Right Side) - This part tears away */}
             <AnimatePresence mode="wait">
                {!isRedeemed ? (
                    <motion.div 
                        initial={{ opacity: 1, x: 0 }}
                        exit={{ 
                            x: 200, 
                            y: 100, 
                            rotate: 45, 
                            opacity: 0,
                            transition: { duration: 0.8, ease: "easeIn" } 
                        }}
                        className="flex-1 bg-white rounded-r-2xl p-4 md:p-6 flex flex-col justify-between relative overflow-hidden"
                    >
                        {/* Background Pattern */}
                        <div className={`absolute top-0 right-0 w-16 md:w-24 h-16 md:h-24 rounded-bl-full opacity-10 ${coupon.color.split(' ')[0]}`} />

                        <div className="z-10">
                            <h3 className="font-bold text-lg md:text-xl text-gray-800 mb-1">{coupon.title}</h3>
                            <p className="text-xs md:text-sm text-gray-600 leading-snug">{coupon.description}</p>
                        </div>

                        <div className="flex justify-end mt-3 md:mt-2">
                             <button
                                onClick={onRedeem}
                                className="px-4 py-1.5 md:px-5 md:py-2 bg-pink-500 text-white text-xs md:text-sm font-bold rounded-full shadow-md hover:bg-pink-600 hover:shadow-lg transition-transform active:scale-95 flex items-center gap-2"
                            >
                                <Ticket size={14} className="md:w-4 md:h-4" />
                                Redeem
                            </button>
                        </div>

                        {/* Notch matches */}
                        <div className="absolute -top-3 -left-3 w-6 h-6 bg-gray-50 rounded-full" />
                        <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-gray-50 rounded-full" />
                    </motion.div>
                ) : (
                    // REDEEMED STATE (Placeholder for structure)
                     <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex-1 bg-gray-100 rounded-r-2xl p-4 md:p-6 flex flex-col items-center justify-center relative border border-gray-200"
                    >
                        <div className="text-gray-400 flex flex-col items-center">
                            <CheckCircle size={28} className="mb-2 opacity-50 md:w-8 md:h-8" />
                            <span className="font-bold text-base md:text-lg uppercase tracking-widest opacity-50 border-2 border-gray-400 px-3 py-1 md:px-4 rounded-md rotate-[-10deg]">
                                REDEEMED
                            </span>
                        </div>
                         {/* Notch matches */}
                        <div className="absolute -top-3 -left-3 w-6 h-6 bg-gray-50 rounded-full" />
                        <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-gray-50 rounded-full" />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    </div>
  );
}
