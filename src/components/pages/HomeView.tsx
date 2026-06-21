/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Product } from '../../types';
import { products } from '../../data';
import { 
  Star, 
  Sparkles, 
  Compass, 
  Check, 
  HelpCircle, 
  ArrowRight, 
  ShieldCheck, 
  RefreshCw, 
  Heart,
  ChevronRight,
  Smile
} from 'lucide-react';

interface HomeViewProps {
  onProductSelect: (product: Product) => void;
  onOpenQuiz: () => void;
  onAddToCart: (product: Product) => void;
}

export default function HomeView({ onProductSelect, onOpenQuiz, onAddToCart }: HomeViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Filtering algorithm
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => {
        if (selectedCategory === 'Tudung') return p.category === 'Tudung';
        if (selectedCategory === 'Baju Kurung') return p.category === 'Baju Kurung';
        if (selectedCategory === 'Kebaya') return p.category === 'Kebaya';
        if (selectedCategory === 'Sets') return p.category === 'Baju Kurung' || p.category === 'Kebaya' || p.category === 'Sets';
        if (selectedCategory === 'Raya Collection') return p.category === 'Raya Collection' || p.id.includes('raya') || p.id.includes('saroja');
        return true;
      });

  // Scroll smoothly to catalog
  const scrollToCatalog = () => {
    const el = document.getElementById('our-pieces');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FAF8F5] text-[#1E1C1A] pb-24 font-sans selection:bg-[#D9A8A0] selection:text-white">
      
      {/* SECTION 1 — HERO & BENTO COLLAGE */}
      <section className="relative min-h-screen pt-28 md:pt-36 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto flex flex-col justify-center">
        
        {/* Trust badge pill */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex self-start items-center space-x-2 bg-white/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#D9A8A0]/30 shadow-xs mb-8"
        >
          <div className="flex text-[#D9A8A0]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-[#D9A8A0]" />
            ))}
          </div>
          <span className="font-mono text-[10px] tracking-widest uppercase font-medium text-[#1E1C1A]">
            4.8 Average Rating · 600+ Reviews
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Copywriting & Offer Panel */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-32">
            <div className="space-y-4">
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#D9A8A0] uppercase block font-semibold">
                Koleksi Mawar SS26
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.05] text-[#1E1C1A] font-light">
                Timeless Modesty, <br />
                <span className="italic text-[#D9A8A0]">Modern Grace.</span>
              </h1>
            </div>

            {/* Trust bullet points */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start space-x-3.5">
                <div className="p-1 rounded-full bg-white border border-neutral-100 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D9A8A0]" />
                </div>
                <div>
                  <h4 className="font-sans text-[13px] font-medium text-[#1E1C1A]">Premium Breathable Fabrics</h4>
                  <p className="font-sans text-xs font-light text-neutral-500">Fine silk organza, washed linen & lightweight matte chiffon drapes</p>
                </div>
              </div>
              <div className="flex items-start space-x-3.5">
                <div className="p-1 rounded-full bg-white border border-neutral-100 mt-0.5">
                  <Compass className="w-3.5 h-3.5 text-[#D9A8A0]" />
                </div>
                <div>
                  <h4 className="font-sans text-[13px] font-medium text-[#1E1C1A]">Free Shipping Across Malaysia</h4>
                  <p className="font-sans text-xs font-light text-neutral-500">Complimentary safe delivery to West & East Malaysia</p>
                </div>
              </div>
              <div className="flex items-start space-x-3.5">
                <div className="p-1 rounded-full bg-white border border-neutral-100 mt-0.5">
                  <Heart className="w-3.5 h-3.5 text-[#D9A8A0]" />
                </div>
                <div>
                  <h4 className="font-sans text-[13px] font-medium text-[#1E1C1A]">New Drops Every Raya & Season</h4>
                  <p className="font-sans text-xs font-light text-neutral-500">Small artisanal capsules made in boutique limited runs</p>
                </div>
              </div>
            </div>

            {/* Price Offer & Main Shop Action */}
            <div className="pt-4 border-t border-neutral-200/50 space-y-4">
              <p className="font-sans text-[14px] text-[#1E1C1A] font-light italic">
                From <span className="font-mono font-semibold text-[#D9A8A0] not-italic">RM89.00/piece</span> — New Arrivals Weekly
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={scrollToCatalog}
                  className="font-mono text-xs tracking-widest uppercase bg-[#1E1C1A] text-white hover:bg-[#D9A8A0] py-4 px-8 rounded-full transition-all duration-300 shadow-xs hover:shadow-md hover:scale-[1.02] cursor-pointer text-center"
                >
                  Shop Collection
                </button>
                <button
                  onClick={onOpenQuiz}
                  className="font-mono text-xs tracking-widest uppercase bg-white text-[#1E1C1A] border border-[#1E1C1A]/20 hover:bg-[#1E1C1A] hover:text-white py-4 px-8 rounded-full transition-all duration-300 text-center cursor-pointer"
                >
                  Find My Style
                </button>
              </div>
            </div>

            {/* Floating Style Quiz Suggestion Card */}
            <div 
              onClick={onOpenQuiz}
              className="group bg-white/70 backdrop-blur-md p-4 rounded-[20px] border border-[#D9A8A0]/10 hover:border-[#D9A8A0]/30 shadow-xs hover:shadow-md transition-all duration-300 flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#D9A8A0]/10 flex items-center justify-center text-[#D9A8A0]">
                  <Smile className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-sans text-[12px] font-semibold text-[#1E1C1A]">Not Sure What Suits You?</p>
                  <p className="font-serif text-xs text-neutral-500 italic">Take our 1-Minute tailoring style quiz →</p>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#1E1C1A] text-white flex items-center justify-center group-hover:bg-[#D9A8A0] transition-colors duration-300">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>

          {/* Right Column: High-Fashion Asymmetric Bento-Grid */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 md:gap-6">
            
            {/* 1. Large Model Wearing Baju Kurung Set (Span 12/7) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="col-span-12 md:col-span-7 h-[380px] bg-neutral-100 rounded-[20px] overflow-hidden relative shadow-xs hover:shadow-md transition-shadow duration-500 group cursor-pointer"
              onClick={scrollToCatalog}
            >
              <img 
                src="/images/home/baju-kurung-model.png" 
                alt="Ratna Baju Kurung set model posing" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-5 pt-12">
                <p className="font-mono text-[9px] text-[#D9A8A0] uppercase tracking-widest">Atelier Series</p>
                <h3 className="font-serif text-xl text-white">Modern Baju Kurung Set</h3>
              </div>
            </motion.div>

            {/* 2. Folded Tudung flat lay soft colors (Span 6/5) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1 }}
              className="col-span-6 md:col-span-5 h-[220px] bg-neutral-100 rounded-[20px] overflow-hidden relative shadow-xs hover:shadow-md transition-shadow duration-500 group cursor-pointer"
              onClick={scrollToCatalog}
            >
              <img 
                src="/images/home/folded-tudung.png" 
                alt="Folded tudungs in soft pastel color palette" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-[#D9A8A0]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>

            {/* 3. Close up fabric/pleating detail shawl (Span 6/5) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="col-span-6 md:col-span-5 h-[280px] bg-neutral-100 rounded-[20px] overflow-hidden relative -mt-0 md:-mt-[140px] shadow-xs hover:shadow-md transition-shadow duration-500 group cursor-pointer"
              onClick={scrollToCatalog}
            >
              <img 
                src="/images/home/tudung-pleat-detail.png" 
                alt="Tudung fabric pleat rendering detail" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-4">
                <span className="font-mono text-[8px] text-white tracking-widest uppercase">Micropress Pleating</span>
              </div>
            </motion.div>

            {/* 4. Texture fabric close up drapes (Span 6/3) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="col-span-6 md:col-span-3 h-[180px] bg-neutral-100 rounded-[20px] overflow-hidden relative shadow-xs hover:shadow-md transition-shadow duration-500 group"
            >
              <img 
                src="/images/home/silk-fibers.png" 
                alt="Woven silk fibers close-up" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* 5. Kebaya detail embroidery shot macro (Span 6/4) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="col-span-12 md:col-span-4 h-[180px] bg-neutral-100 rounded-[20px] overflow-hidden relative shadow-xs hover:shadow-md transition-shadow duration-500 group cursor-pointer"
              onClick={scrollToCatalog}
            >
              <img 
                src="/images/home/embroidery-detail.png" 
                alt="Arisanal embroidery detail kebaya set" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <span className="font-mono text-[8px] text-white tracking-widest uppercase">Kebaya Embroidery</span>
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* SECTION 2 — "OUR PIECES" PRODUCT SHOWCASE */}
      <section id="our-pieces" className="my-32 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto scroll-mt-24">
        
        {/* Title elements */}
        <div className="text-center space-y-3 mb-16 select-none">
          <span className="font-mono text-[10px] tracking-[0.3em] text-[#D9A8A0] uppercase block font-bold">
            OUR PIECES
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#1E1C1A] tracking-tight font-light col-span-3">
            Crafted For Every Moment
          </h2>
          <div className="w-12 h-[1px] bg-[#D9A8A0] mx-auto" />
        </div>

        {/* Dynamic Category Filtering Nav Links */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12 max-w-2xl mx-auto">
          {['All', 'Tudung', 'Baju Kurung', 'Kebaya', 'Sets', 'Raya Collection'].map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 text-[10px] font-mono tracking-widest uppercase rounded-full border transition-all duration-300 cursor-pointer ${
                  isActive 
                    ? 'bg-[#1E1C1A] text-white border-[#1E1C1A] shadow-xs' 
                    : 'bg-white text-neutral-500 border-neutral-200/60 hover:text-[#1E1C1A] hover:border-neutral-400'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 3-Column Card Grid with staggered entrance */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: (idx % 3) * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div onClick={() => onProductSelect(product)} className="cursor-pointer group">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 rounded-[20px] mb-4 shadow-2xs group-hover:shadow-md transition-shadow duration-500">
                  
                  {/* Front image */}
                  <img 
                    src={product.frontImage} 
                    alt={product.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
                  />
                  
                  {/* Hover alt image overlap */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out">
                    <img 
                      src={product.altImage} 
                      alt={product.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover scale-[1.03]"
                    />
                  </div>

                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-xs px-2.5 py-1 rounded-full border border-neutral-100">
                    <span className="font-mono text-[8px] text-[#1E1C1A] tracking-widest uppercase">
                      {product.category || 'Atelier'}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-serif text-lg md:text-xl text-[#1E1C1A] font-normal tracking-tight group-hover:text-[#D9A8A0] transition-colors duration-300">
                    {product.name}
                  </h3>
                  <span className="font-mono text-[13px] text-[#1E1C1A] font-semibold">
                    {product.price}
                  </span>
                </div>
                <p className="font-sans text-xs text-neutral-400 font-light line-clamp-1 mb-4 leading-normal">
                  {product.description}
                </p>
              </div>

              {/* OUTLINED PILL BUTTON below */}
              <div className="mt-2 text-center">
                <button
                  onClick={() => onAddToCart(product)}
                  className="font-mono text-[9px] tracking-[0.25em] uppercase w-full bg-white text-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-white border border-[#1E1C1A] hover:border-[#1E1C1A] py-3 px-5 rounded-full transition-all duration-300 cursor-pointer shadow-2xs hover:shadow-xs hover:scale-[1.01]"
                >
                  Shop Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24 select-none">
            <span className="font-mono text-xs text-neutral-400 tracking-widest block uppercase">
              Aucune pièce disponible
            </span>
            <p className="font-serif text-lg italic text-[#1E1C1A] mt-2">No custom drapes match this category currently yet.</p>
          </div>
        )}

      </section>

      {/* SECTION 3 — LIFESTYLE / VALUE PROP SPLIT */}
      <section className="bg-white/60 py-24 md:py-32 px-6 md:px-12 lg:px-16 border-y border-neutral-200/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Values & Highlights */}
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="font-mono text-[9px] tracking-[0.3em] text-[#D9A8A0] uppercase block font-bold">
                Boutique Philosophy
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-[#1E1C1A] tracking-tight font-light leading-[1.12]">
                Style Made Just <br />
                <span className="italic font-normal text-[#D9A8A0]">for You.</span>
              </h2>
            </div>

            <p className="font-sans text-[13px] md:text-[14px] font-light text-neutral-500 leading-relaxed max-w-lg">
              We design elegant modest couture that respects regional tropical humidity. With each piece meticulously designed, cut, and sewn under natural shade in our Kuala Lumpur boutique, our fits are second to none.
            </p>

            {/* 3 Bullet points with nice icons */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="mt-1 p-1 bg-[#FAF8F5] rounded-full border border-neutral-200/50">
                  <Check className="w-4 h-4 text-[#D9A8A0]" />
                </div>
                <div>
                  <h4 className="font-sans text-[13px] font-semibold text-[#1E1C1A]">Personal Styling Consultations</h4>
                  <p className="font-sans text-xs text-neutral-400 font-light">Complimentary digital sizing match over WhatsApp or in-person private fits</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="mt-1 p-1 bg-[#FAF8F5] rounded-full border border-neutral-200/50">
                  <Check className="w-4 h-4 text-[#D9A8A0]" />
                </div>
                <div>
                  <h4 className="font-sans text-[13px] font-semibold text-[#1E1C1A]">Soft, Breathable, Tropical-Friendly Fabrics</h4>
                  <p className="font-sans text-xs text-neutral-400 font-light">Constructed explicitly to circulate breeze and handle heat in Borneo and Semenanjung</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="mt-1 p-1 bg-[#FAF8F5] rounded-full border border-neutral-200/50">
                  <Check className="w-4 h-4 text-[#D9A8A0]" />
                </div>
                <div>
                  <h4 className="font-sans text-[13px] font-semibold text-[#1E1C1A]">Easy Size Exchange Within 14 Days</h4>
                  <p className="font-sans text-xs text-neutral-400 font-light">Hassle-free return collection to match your measurements flawlessly</p>
                </div>
              </div>
            </div>

            {/* Buttons Row */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={scrollToCatalog}
                className="font-mono text-xs tracking-widest uppercase bg-[#1E1C1A] text-white hover:bg-[#D9A8A0] py-4 px-8 rounded-full transition-all duration-300 text-center cursor-pointer shadow-xs"
              >
                Shop Now
              </button>
              <button
                onClick={onOpenQuiz}
                className="font-mono text-xs tracking-widest uppercase bg-transparent text-[#1E1C1A] border border-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-white py-4 px-8 rounded-full transition-all duration-300 text-center cursor-pointer"
              >
                  Take the Style Quiz
              </button>
            </div>

          </div>

          {/* Right Column: Full-Height Lifestyle Photo */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="relative aspect-[3/4] w-full rounded-[24px] overflow-hidden shadow-lg"
            >
              <img 
                src="/images/home/bridal-kebaya.png" 
                alt="Atelier Mawar bridal kebaya posing drapes" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-[1500ms]"
              />
              <div className="absolute inset-0 bg-[#D9A8A0]/10 mix-blend-overlay" />
            </motion.div>

            {/* Floating Trust Badge Overlay */}
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-[20px] shadow-md border border-neutral-100 max-w-xs hidden sm:block">
              <p className="font-mono text-[9px] text-[#D9A8A0] tracking-widest uppercase mb-1 font-bold">LIFELONG MEMBERSHIP</p>
              <p className="font-serif text-[12px] italic text-[#1E1C1A] leading-normal font-light">
                "Finding elegance that fits our cultural values perfectly without sacrificing comfort in the Malaysian sun."
              </p>
              <p className="font-mono text-[8px] text-neutral-400 uppercase tracking-widest mt-2">— Farah H., Selangor</p>
            </div>
          </div>

        </div>

        {/* Small disclaimer microcopy */}
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-neutral-200/40">
          <p className="font-mono text-[8px] text-neutral-400 tracking-wider text-center">
            *Based on customer survey of 200+ Atelier Mawar members on fit satisfaction and repeat purchases.
          </p>
        </div>
      </section>

    </div>
  );
}
