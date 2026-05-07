import React, { useRef, useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Heart, MessageCircle, Share2, ShoppingCart, UserPlus, Play, Pause, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { formatCurrency, cn } from '../lib/utils';

export default function DiscoveryFeed() {
  return (
    <div className="fixed inset-0 bg-black z-50 overflow-hidden">
      {/* Top Header */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-50 bg-gradient-to-b from-black/60 to-transparent">
        <button className="bg-white/10 backdrop-blur rounded-full p-2">
           <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <div className="flex space-x-6">
           <button className="text-white/60 text-sm font-bold uppercase tracking-widest">Following</button>
           <button className="text-white text-sm font-bold uppercase tracking-widest relative">
              For You
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-accent rounded-full" />
           </button>
        </div>
        <div className="w-9 h-9" /> {/* Spacer */}
      </div>

      <div className="h-full overflow-y-scroll snap-y snap-mandatory no-scrollbar">
        {PRODUCTS.map((product) => (
          <FeedItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

function FeedItem({ product }: { product: Product; key?: string }) {
  const [ref, inView] = useInView({ threshold: 0.5 });
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (inView) {
      videoRef.current?.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current?.pause();
      setIsPlaying(false);
    }
  }, [inView]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div ref={ref} className="h-full w-full snap-start relative bg-neutral-900 group">
      {/* Video / Image Display */}
      {product.videoUrl ? (
        <video
          ref={videoRef}
          src={product.videoUrl}
          className="h-full w-full object-cover"
          loop
          muted
          playsInline
          onClick={togglePlay}
        />
      ) : (
        <img 
          src={product.image} 
          className="h-full w-full object-cover" 
          alt={product.name} 
        />
      )}

      {/* Play/Pause Indicator Overlay */}
      {!isPlaying && (
         <div className="absolute inset-0 flex items-center justify-center bg-black/10 pointer-events-none">
            <Pause className="w-16 h-16 text-white/40 fill-white/10" />
         </div>
      )}

      {/* Right Side Actions */}
      <div className="absolute right-4 bottom-32 flex flex-col items-center space-y-6 z-20">
        <div className="flex flex-col items-center group">
           <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-lg p-0.5 relative">
              <img src={product.seller.avatar} className="w-full h-full rounded-full object-cover" alt="" />
              <button className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-primary rounded-full p-1 border-2 border-white shadow scale-90 group-hover:scale-100 transition-transform">
                 <UserPlus className="w-3 h-3 text-white stroke-[3]" />
              </button>
           </div>
        </div>

        <button 
          onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
          className="flex flex-col items-center"
        >
           <div className="w-12 h-12 glass-morphism rounded-full flex items-center justify-center text-white mb-1 shadow-lg">
              <Heart className={cn("w-6 h-6", isLiked ? "text-red-500 fill-red-500" : "text-white")} />
           </div>
           <span className="text-white text-[10px] font-bold drop-shadow-md">12.4K</span>
        </button>

        <button className="flex flex-col items-center">
           <div className="w-12 h-12 glass-morphism rounded-full flex items-center justify-center text-white mb-1 shadow-lg">
              <MessageCircle className="w-6 h-6" />
           </div>
           <span className="text-white text-[10px] font-bold drop-shadow-md">842</span>
        </button>

        <button className="flex flex-col items-center">
           <div className="w-12 h-12 glass-morphism rounded-full flex items-center justify-center text-white mb-1 shadow-lg">
              <Share2 className="w-6 h-6" />
           </div>
           <span className="text-white text-[10px] font-bold drop-shadow-md">Share</span>
        </button>
      </div>

      {/* Bottom Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 pt-24 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10">
        <div className="flex flex-col space-y-4 max-w-[80%]">
           <div>
              <div className="flex items-center space-x-2 mb-2">
                 <h3 className="text-white font-bold text-lg">@{product.seller.name.replace(/\s/g, '').toLowerCase()}</h3>
                 <span className="bg-primary text-white text-[8px] px-1.5 py-0.5 rounded font-black italic">VERIFIED</span>
              </div>
              <p className="text-white/90 text-sm font-medium line-clamp-2 leading-snug">
                 {product.description} <span className="text-accent font-bold">#EzigboAhia #MarketReady</span>
              </p>
           </div>
           
           <div className="flex flex-col space-y-3">
              <div className="flex items-center space-x-3">
                 <div className="bg-accent text-white px-3 py-1.5 rounded-lg flex items-center shadow-lg shadow-accent/20">
                    <span className="text-[12px] font-black">{formatCurrency(product.price)}</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <span className="bg-red-500 text-[10px] px-2 py-0.5 rounded text-white font-bold animate-pulse">HOT</span>
                    <span className="text-white/80 text-[10px] uppercase font-bold tracking-wider">12 Sold today</span>
                 </div>
              </div>
              <div className="flex items-center text-white/60 text-[10px]">
                 <Play className="w-2.5 h-2.5 mr-2 fill-white/60" />
                 <span className="truncate italic">Original Sound - {product.seller.name}</span>
              </div>
           </div>
        </div>

        {/* CTA Button */}
        <div className="absolute bottom-10 right-6 flex flex-col items-center z-20">
           <motion.button 
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white text-2xl shadow-2xl shadow-accent/40 border-4 border-white mb-4"
           >
              ⚡
           </motion.button>
           <button className="bg-white/10 backdrop-blur-xl rounded-full p-2 border border-white/20">
              <div className="w-5 h-5 bg-accent rounded-full animate-pulse shadow-lg shadow-accent/50" />
           </button>
        </div>
      </div>
    </div>
  );
}
