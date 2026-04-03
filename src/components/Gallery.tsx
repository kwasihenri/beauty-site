import { motion } from "motion/react";
import { useState } from "react";

const galleryImages = [
  { id: 1, url: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800", category: "Hair" },
  { id: 2, url: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800", category: "Makeup" },
  { id: 3, url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800", category: "Nails" },
  { id: 4, url: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800", category: "Hair" },
  { id: 5, url: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800", category: "Makeup" },
  { id: 6, url: "https://images.unsplash.com/photo-1519415510236-8559b1985602?auto=format&fit=crop&q=80&w=800", category: "Skin" },
];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Hair", "Makeup", "Nails", "Skin"];

  const filteredImages = filter === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  return (
    <section id="gallery" className="py-24 px-6 bg-brand-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-brand-gold mb-4 block">
            Visual Inspiration
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-8">
            Our <span className="italic text-brand-gold">Masterpieces</span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-xs uppercase tracking-widest pb-1 transition-all border-b-2 ${
                  filter === cat ? "border-brand-gold text-brand-gold" : "border-transparent text-brand-ink/40 hover:text-brand-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <motion.div
              layout
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="relative aspect-square overflow-hidden rounded-xl group"
            >
              <img
                src={image.url}
                alt={`Gallery ${image.id}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-ink/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs uppercase tracking-[0.2em] font-medium border border-white/40 px-4 py-2 rounded-full">
                  View Project
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
