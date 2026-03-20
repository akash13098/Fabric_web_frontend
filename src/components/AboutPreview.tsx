import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import craftsmanshipImg from "@/assets/about-craftsmanship.jpg";

const AboutPreview = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-2xl"
        >
          <img
            src={craftsmanshipImg}
            alt="Textile craftsmanship"
            loading="lazy"
            className="w-full h-[400px] lg:h-[500px] object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Our Heritage</p>
          <h2 className="heading-section text-foreground mb-6">A Legacy Woven in Time</h2>
          <p className="text-elegant mb-8">
            With over 52+ years of textile craftsmanship, Shah Nihalchand Padamchand has been a trusted name in quality fabrics, blending tradition with innovation. From the heart of Rajasthan, we deliver fabrics that carry the soul of Indian artistry.
          </p>
          <Link to="/about" className="btn-luxury">
            Learn More
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPreview;
