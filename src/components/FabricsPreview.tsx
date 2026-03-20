import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import fabricRubia from "@/assets/fabric-rubia.jpg";
import fabricTerryRubia from "@/assets/fabric-terry-rubia.jpg";
import fabricCambric from "@/assets/fabric-cambric.jpg";

const fabrics = [
  { name: "Rubia", image: fabricRubia, desc: "Classic fine-weave cotton with a smooth, luxurious finish." },
  { name: "Terry Rubia", image: fabricTerryRubia, desc: "Soft terry-loop texture combining comfort with elegance." },
  { name: "Cambric", image: fabricCambric, desc: "Lightweight, finely woven cotton with a crisp hand feel." },
];

const FabricsPreview = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">What We Make</p>
          <h2 className="heading-section text-foreground">Our Fabrics</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {fabrics.map((fabric, i) => (
            <motion.div
              key={fabric.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group"
            >
              <div className="overflow-hidden rounded-2xl mb-6">
                <img
                  src={fabric.image}
                  alt={fabric.name}
                  loading="lazy"
                  className="w-full h-[350px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="font-heading text-xl text-foreground mb-2">{fabric.name}</h3>
              <p className="text-elegant text-sm">{fabric.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-14"
        >
          <Link to="/fabrics" className="btn-luxury">
            View All Fabrics
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FabricsPreview;
