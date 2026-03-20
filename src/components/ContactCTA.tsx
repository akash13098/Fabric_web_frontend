import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import texturePattern from "@/assets/texture-pattern.png";

const ContactCTA = () => {
  return (
    <section
      className="relative section-padding overflow-hidden"
      style={{
        backgroundImage: `url(${texturePattern})`,
        backgroundSize: "300px",
        backgroundRepeat: "repeat",
      }}
    >
      <div className="absolute inset-0 bg-background/90" />
      <div className="relative max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Get In Touch</p>
          <h2 className="heading-section text-foreground mb-6">
            Connect With Us for Premium Fabrics
          </h2>
          <p className="text-elegant mb-10 max-w-xl mx-auto">
            Whether you're a retailer, designer, or exporter — we'd love to partner with you.
          </p>
          <Link to="/contact" className="btn-luxury">
            Contact Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTA;
