import { motion } from "motion/react";
import { Scissors, Sparkles, Wind, Heart } from "lucide-react";
import { Service } from "@/src/types";

const services: Service[] = [
  {
    id: "1",
    title: "Signature Haircut",
    description: "Precision cutting tailored to your face shape and hair texture.",
    price: "$85+",
    duration: "60 min",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "2",
    title: "Balayage Artistry",
    description: "Hand-painted highlights for a natural, sun-kissed glow.",
    price: "$220+",
    duration: "180 min",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "3",
    title: "Radiance Facial",
    description: "Deep cleansing and hydration for a luminous complexion.",
    price: "$120",
    duration: "75 min",
    category: "Skin",
    image: "https://images.unsplash.com/photo-1570172619241-7b18c29ed491?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "4",
    title: "Luxe Manicure",
    description: "Complete nail care with premium polish and hand massage.",
    price: "$55",
    duration: "45 min",
    category: "Nails",
    image: "https://images.unsplash.com/photo-1604654894610-df4906687103?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-sm font-medium uppercase tracking-[0.3em] text-brand-gold mb-4 block">
              Our Expertise
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light leading-tight">
              Curated Services for Your <br />
              <span className="italic">Unique Beauty</span>
            </h2>
          </div>
          <p className="text-brand-ink/60 max-w-sm font-light leading-relaxed">
            From precision cuts to revitalizing skin treatments, we offer a full spectrum of luxury beauty services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl mb-6">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider">
                  {service.category}
                </div>
              </div>
              <h3 className="text-xl font-serif mb-2 group-hover:text-brand-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-brand-ink/60 mb-4 font-light line-clamp-2">
                {service.description}
              </p>
              <div className="flex items-center justify-between border-t border-brand-ink/5 pt-4">
                <span className="text-brand-gold font-medium">{service.price}</span>
                <span className="text-[10px] uppercase tracking-widest opacity-40">{service.duration}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest border-b border-brand-ink pb-1 hover:text-brand-gold hover:border-brand-gold transition-all">
            View Full Service Menu
          </button>
        </div>
      </div>
    </section>
  );
}
