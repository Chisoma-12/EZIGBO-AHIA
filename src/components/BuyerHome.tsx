import { motion } from 'motion/react';
import { Search, MapPin, Bell, Wallet, ChevronDown, ListFilter, Heart } from 'lucide-react';
import { CATEGORIES, PRODUCTS, MOCK_USER } from '../constants';
import { formatCurrency } from '../lib/utils';
import { Product } from '../types';

export default function BuyerHome() {
  return (
    <div className="pb-24 px-4 pt-4 pt-12">
      {/* Header */}
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <div className="bg-gray-100 p-2 rounded-full">
            <MapPin className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 font-medium">Deliver to</p>
            <div className="flex items-center">
              <span className="text-xs font-bold">Aba, Abia State</span>
              <ChevronDown className="w-3 h-3 ml-1" />
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="bg-primary/5 px-3 py-1.5 rounded-xl border border-primary/10 flex items-center">
             <Wallet className="w-4 h-4 text-primary mr-1 bg-accent/20 rounded p-0.5" />
             <div className="text-right">
                <p className="text-[8px] text-gray-500 uppercase leading-none">Wallet</p>
                <p className="text-xs font-bold leading-none mt-1">₦24,850</p>
             </div>
          </div>
          <div className="relative">
            <Bell className="w-6 h-6 text-primary" />
            <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 border-2 border-white rounded-full" />
          </div>
        </div>
      </header>

      {/* Hero card */}
      <div className="relative mb-8 rounded-3xl overflow-hidden bg-primary p-6 h-44 flex flex-col justify-center">
        <div className="relative z-10 w-2/3">
           <h2 className="text-white text-xl font-bold leading-tight">Shop. Sell. Deliver. Earn.</h2>
           <p className="text-white/80 text-xs mt-2 font-medium">Together, We Grow.</p>
           <button className="mt-4 bg-accent text-primary px-5 py-2 rounded-xl text-xs font-bold shadow-lg shadow-accent/20">
             Shop Now
           </button>
        </div>
        {/* Mock Graphic Elements */}
        <div className="absolute right-[-10%] top-[10%] w-48 h-48 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute right-4 bottom-4 w-24 h-24 overflow-hidden rounded-2xl border-4 border-white/10 opacity-40">
           <img 
            src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=200" 
            alt="Market" 
            className="w-full h-full object-cover grayscale brightness-125"
           />
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-8">
        <input 
          type="text" 
          placeholder="Search for viral products..." 
          className="w-full bg-white border border-gray-100 rounded-full py-3.5 pl-12 pr-4 text-sm font-medium shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <ListFilter className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
      </div>

      {/* Categories Grid */}
      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold">What would you like to do?</h3>
          <button className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">See all</button>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="flex flex-col items-center">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-premium border border-gray-50 mb-2 transition-transform active:scale-95">
                 {cat.id === 'food' && <div className="text-2xl">🍲</div>}
                 {cat.id === 'foodstuff' && <div className="text-2xl">🧺</div>}
                 {cat.id === 'market-women' && <div className="text-2xl">👩🏾‍🍳</div>}
                 {cat.id === 'dispatch' && <div className="text-2xl">🏍️</div>}
                 {cat.id === 'more' && <div className="text-2xl">⠿</div>}
              </div>
              <span className="text-[10px] font-bold text-center text-gray-600 truncate w-full">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Delivery Banner */}
      <div className="bg-white border border-gray-50 rounded-2xl p-4 mb-8 flex items-center justify-between shadow-premium">
        <div className="flex items-center">
           <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mr-3">
              <span className="text-2xl">🛵</span>
           </div>
           <div>
              <p className="text-[10px] font-bold text-primary mb-0.5">Fast & Reliable Delivery</p>
              <p className="text-[8px] text-gray-500">Across towns and villages</p>
           </div>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-white text-[10px] font-bold px-4 py-2 rounded-lg transition-colors">
           Book Now
        </button>
      </div>

      {/* Smart Picks */}
      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-2">
            <h3 className="text-sm font-bold">Smart Picks For You</h3>
            <span className="bg-accent/20 text-accent text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase">AI RECOMMENDED</span>
          </div>
          <button className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">See all</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
           {PRODUCTS.slice(0, 2).map((product) => (
             <ProductCard key={product.id} product={product} />
           ))}
        </div>
      </section>

      {/* Conversion Banner/Proof */}
      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm">🛡️</span>
          <span className="text-[10px] font-bold text-amber-800 uppercase tracking-tight">Escrow Protected</span>
        </div>
        <p className="text-[9px] text-amber-700 font-medium">Your payment is held securely and only released when you confirm delivery.</p>
      </div>

      {/* Local Markets Section */}
      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold">Trending in {MOCK_USER.location.split(',')[0]}</h3>
          <button className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">See all</button>
        </div>
        <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-4">
           {PRODUCTS.map((product) => (
             <div key={'trending-'+product.id} className="min-w-[140px] bg-white rounded-2xl p-2 border border-gray-50 shadow-sm">
                <div className="h-24 rounded-lg overflow-hidden mb-2">
                  <img src={product.image} className="w-full h-full object-cover" alt="" />
                </div>
                <p className="text-[10px] font-bold truncate">{product.name}</p>
                <p className="text-[10px] font-black mt-1 text-accent">{formatCurrency(product.price)}</p>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product }: { product: Product; key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl overflow-hidden border border-gray-50 shadow-premium group"
    >
      <div className="relative h-32 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform group-hover:scale-110"
        />
        <div className="absolute top-2 right-2 bg-white/80 backdrop-blur rounded-full p-2 flex items-center justify-center shadow-sm">
           <Heart className="w-3.5 h-3.5 text-red-500" />
        </div>
        {product.hot && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-[8px] font-black px-2 py-0.5 rounded-sm uppercase tracking-tighter">
            HOT
          </div>
        )}
      </div>
      <div className="p-3">
         <h4 className="text-[11px] font-bold text-gray-800 truncate mb-1">{product.name}</h4>
         <div className="flex items-center justify-between">
            <p className="text-[11px] font-black text-primary">{formatCurrency(product.price)}</p>
            <p className="text-[9px] text-gray-400 font-medium">{product.weight}</p>
         </div>
         <button className="w-full mt-3 bg-primary text-white text-[10px] font-bold py-2 rounded-xl transition-all active:scale-95 shadow-lg shadow-primary/10">
            Buy Now
         </button>
      </div>
    </motion.div>
  );
}
