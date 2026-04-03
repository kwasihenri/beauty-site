import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10 aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1000"
                alt="Our Founder"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-10 -left-10 w-40 h-40 border border-brand-gold/20 rounded-full -z-10" />
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-sm font-medium uppercase tracking-[0.3em] text-brand-gold block">
                Our Philosophy
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-light leading-tight">
                Where <span className="italic">Luxury</span> Meets <br />
                Personalized Care
              </h2>
            </div>
            
            <p className="text-brand-ink/70 font-light leading-relaxed text-lg">
              Founded in 2015, Lumina was born from a simple vision: to create a sanctuary where beauty is celebrated as an art form. We believe that every individual possesses a unique essence that deserves to be nurtured and highlighted.
            </p>
            
            <p className="text-brand-ink/70 font-light leading-relaxed">
              Our team of master stylists and wellness experts are continuously trained in the latest global techniques, ensuring that every visit to Lumina is not just an appointment, but a transformative journey.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <h4 className="text-3xl font-serif text-brand-gold mb-1">10+</h4>
                <p className="text-[10px] uppercase tracking-widest opacity-60">Years of Excellence</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-brand-gold mb-1">25k+</h4>
                <p className="text-[10px] uppercase tracking-widest opacity-60">Happy Clients</p>
              </div>
            </div>

            <button className="bg-brand-ink text-white px-10 py-4 rounded-full text-sm font-medium uppercase tracking-widest hover:bg-brand-gold transition-all">
              Meet the Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
