import { motion } from "framer-motion";

const images = [
  {
    src: "https://static.wixstatic.com/media/f47e65_346f9751fce64ed0b05cd82189f2cc07~mv2.png",
    alt: "Premium textile collection",
  },
  {
    src: "https://static.wixstatic.com/media/f47e65_c494505cbd1645cabe15bd2406e437e8~mv2.png",
    alt: "Luxury fabric showcase",
  },
];

const ImageShowcase = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Our Collection</p>
          <h2 className="heading-section text-foreground">Curated Textiles</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="overflow-hidden rounded-2xl group"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageShowcase;
