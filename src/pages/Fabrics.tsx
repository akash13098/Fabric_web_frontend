import { motion } from "framer-motion";
import hero2 from "@/assets/hero-2.jpg";
import fabricRubia from "@/assets/fabric-rubia.jpg";
import fabricTerryRubia from "@/assets/fabric-terry-rubia.jpg";
import fabricCambric from "@/assets/fabric-cambric.jpg";
import { Link } from "react-router-dom";

const fabrics = [
  {
    name: "Rubia",
    image: fabricRubia,
    description:
      "Rubia is a classic cotton fabric known for its fine, smooth weave and subtle sheen. It is widely used in traditional Indian garments, linings, and ceremonial wear. Our Rubia is crafted from premium long-staple cotton, offering superior drape and durability.",
    features: ["Smooth finish", "Lightweight", "Breathable", "Available in 50+ colours"],
  },
  {
    name: "Terry Rubia",
    image: fabricTerryRubia,
    description:
      "Terry Rubia combines the elegance of Rubia with a soft terry-loop texture. This unique fabric is ideal for towels, bathrobes, and home textiles. Our Terry Rubia is produced with a dense loop construction that ensures high absorbency and lasting softness.",
    features: ["Absorbent terry loops", "Soft hand feel", "Durable", "Multiple GSM options"],
  },
  {
    name: "Cambric",
    image: fabricCambric,
    description:
      "Cambric is a finely woven, lightweight cotton fabric with a crisp finish. Traditionally used for shirts, dresses, and handkerchiefs, our Cambric is produced with precision weaving to ensure a smooth surface and consistent quality across every roll.",
    features: ["Crisp texture", "Fine weave", "Ideal for printing", "Versatile usage"],
  },
];

const Fabrics = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <img src={hero2} alt="Our Fabrics" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-4">Our Collection</p>
            <h1 className="heading-display text-cream">Our Fabrics</h1>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding bg-background">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-elegant">
              For over five decades, we have perfected the art of producing premium cotton fabrics. Each textile is a
              testament to our commitment to quality, crafted with care in the heart of Rajasthan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Fabric Details */}
      {fabrics.map((fabric, i) => (
        <section
          key={fabric.name}
          className={`section-padding ${i % 2 === 0 ? "bg-muted/30" : "bg-background"}`}
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className={`overflow-hidden rounded-2xl ${i % 2 !== 0 ? "lg:order-2" : ""}`}
            >
              <img
                src={fabric.image}
                alt={fabric.name}
                loading="lazy"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className={i % 2 !== 0 ? "lg:order-1" : ""}
            >
              <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Premium Fabric</p>
              <h2 className="heading-section text-foreground mb-6">{fabric.name}</h2>
              <p className="text-elegant mb-8">{fabric.description}</p>
              <div className="flex flex-wrap gap-3">
                {fabric.features.map((f) => (
                  <span
                    key={f}
                    className="px-5 py-2 rounded-full bg-muted text-sm font-body text-foreground tracking-wide"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section-padding bg-accent">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Get In Touch</p>
            <h2 className="heading-section text-cream mb-6">Interested in Our Fabrics?</h2>
            <p className="text-cream/70 font-body text-base md:text-lg leading-relaxed mb-10">
              We offer custom orders, bulk pricing, and a wide range of colours. Contact us to discuss your requirements.
            </p>
            <Link to="/contact" className="btn-luxury-gold">
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Fabrics;
