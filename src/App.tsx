import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Footer from "./components/Footer";
import StyleConsultant from "./components/StyleConsultant";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading for a premium feel
    const timer = setTimeout(() => setIsLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen selection:bg-brand-gold selection:text-white">
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-cream flex flex-col items-center justify-center gap-6"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-20 h-20 rounded-full border-2 border-brand-gold border-t-transparent animate-spin"
            />
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="font-serif text-2xl italic tracking-widest text-brand-gold"
            >
              Lumina
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {isLoaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navbar />
          <main>
            <Hero />
            <Services />
            <About />
            <Gallery />
            
            {/* Testimonials Section */}
            <section className="py-24 px-6 bg-brand-ink text-white overflow-hidden">
              <div className="max-w-7xl mx-auto text-center">
                <span className="text-sm font-medium uppercase tracking-[0.3em] text-brand-gold mb-8 block">
                  Kind Words
                </span>
                <div className="max-w-3xl mx-auto">
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl md:text-4xl font-serif italic font-light leading-relaxed mb-12"
                  >
                    "The atmosphere at Lumina is unlike any other. I walked in feeling stressed and walked out feeling like a new person. My balayage is absolutely stunning!"
                  </motion.p>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-gold">
                      <img src="https://i.pravatar.cc/150?u=1" alt="Client" />
                    </div>
                    <span className="text-sm font-medium uppercase tracking-widest">Sophia Montgomery</span>
                    <span className="text-[10px] uppercase tracking-widest opacity-40">Loyal Client</span>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-6 bg-brand-gold text-white text-center">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl md:text-7xl font-serif font-light mb-8">
                  Ready for your <span className="italic">transformation?</span>
                </h2>
                <p className="text-xl mb-12 font-light opacity-90">
                  Book your personalized consultation today and discover the Lumina difference.
                </p>
                <button className="bg-white text-brand-ink px-12 py-5 rounded-full text-sm font-bold uppercase tracking-[0.2em] hover:bg-brand-ink hover:text-white transition-all shadow-xl">
                  Book Appointment
                </button>
              </div>
            </section>
          </main>
          <Footer />
          <StyleConsultant />
        </motion.div>
      )}
    </div>
  );
}

