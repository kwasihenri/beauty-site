import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Parallax-like feel */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920"
          alt="Luxury Salon Interior"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/20 via-transparent to-brand-cream" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-brand-gold mb-4 block">
            Experience the Art of Beauty
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-light leading-[1.1] mb-8 text-balance">
            Elevate Your <span className="italic">Essence</span>, <br />
            Define Your <span className="text-brand-gold">Style</span>.
          </h1>
          <p className="text-lg md:text-xl text-brand-ink/70 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            A sanctuary where luxury meets wellness. Our expert artisans are dedicated to crafting your perfect look in an atmosphere of pure serenity.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group bg-brand-ink text-white px-10 py-4 rounded-full text-sm font-medium uppercase tracking-widest hover:bg-brand-gold transition-all flex items-center gap-2">
              Explore Services
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button className="px-10 py-4 rounded-full text-sm font-medium uppercase tracking-widest border border-brand-ink/20 hover:border-brand-ink transition-all">
              Our Story
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] opacity-40">Scroll to explore</span>
        <div className="w-px h-12 bg-brand-ink/20" />
      </motion.div>
    </section>
  );
}
