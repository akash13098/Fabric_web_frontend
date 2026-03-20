import { motion } from "framer-motion";
import hero1 from "@/assets/hero-1.jpg";
import craftsmanshipImg from "@/assets/about-craftsmanship.jpg";
import hero3 from "@/assets/hero-3.jpg";
import { Award, Heart, CheckCircle } from "lucide-react";

const values = [
  { icon: Award, title: "Quality", desc: "Every thread is selected for excellence. Our fabrics pass rigorous quality checks." },
  { icon: Heart, title: "Tradition", desc: "Rooted in Rajasthani textile heritage — honoring methods passed through generations." },
  { icon: CheckCircle, title: "Consistency", desc: "Reliable supply, uniform quality, and trusted partnerships built over decades." },
];

import fabricRubia from "@/assets/fabric-rubia.jpg";
import fabricTerryRubia from "@/assets/fabric-terry-rubia.jpg";
import fabricCambric from "@/assets/fabric-cambric.jpg";

const products = [
  { name: "Rubia", image: fabricRubia },
  { name: "Terry Rubia", image: fabricTerryRubia },
  { name: "Cambric", image: fabricCambric },
];

const About = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <img src={hero1} alt="About us" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-4">Est. 1974</p>
            <h1 className="heading-display text-cream">Our Story</h1>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">The Beginning</p>
            <h2 className="heading-section text-foreground mb-8">Established in 1974</h2>
            <p className="text-elegant max-w-2xl mx-auto">
              Founded in the historic textile town of Pali, Rajasthan, Shah Nihalchand Padamchand began as a humble enterprise with a singular vision — to craft fabrics of uncompromising quality. Over five decades, we have grown into a trusted name in textile manufacturing and wholesale, serving clients across India and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-2xl"
          >
            <img src={craftsmanshipImg} alt="Craftsmanship" loading="lazy" className="w-full h-[400px] lg:h-[500px] object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Artistry</p>
            <h2 className="heading-section text-foreground mb-6">52+ Years of Textile Craftsmanship</h2>
            <p className="text-elegant mb-6">
              Our artisans blend age-old techniques with modern precision. Every fabric that leaves our facility carries the imprint of Rajasthani textile tradition — from the selection of raw materials to the final finishing touches.
            </p>
            <p className="text-elegant">
              We take pride in maintaining the highest standards of craftsmanship, ensuring that each piece reflects the rich heritage of Indian textiles.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">What We Make</p>
            <h2 className="heading-section text-foreground mb-12">Our Fabrics</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group text-center"
              >
                <div className="overflow-hidden rounded-2xl mb-4">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-[300px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-heading text-xl text-foreground tracking-wide">{p.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-accent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">What Drives Us</p>
            <h2 className="heading-section text-cream">Our Values</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="text-center p-8"
              >
                <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-cream/10 flex items-center justify-center">
                  <v.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-heading text-xl mb-3 text-cream">{v.title}</h3>
                <p className="font-body text-sm text-cream/70 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Background image section */}
      <section className="relative h-[40vh] overflow-hidden">
        <img src={hero3} alt="Indian textile art" loading="lazy" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-heading text-2xl md:text-4xl text-cream text-center italic px-6"
          >
            "Where every thread tells a story"
          </motion.p>
        </div>
      </section>
    </>
  );
};

export default About;
