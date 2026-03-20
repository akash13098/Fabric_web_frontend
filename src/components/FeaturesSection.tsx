import { motion } from "framer-motion";
import { Scissors, Package, Palette } from "lucide-react";

const features = [
  {
    icon: Scissors,
    title: "Custom Fabric Cutting",
    description: "Precision cutting tailored to your exact specifications, ensuring zero waste and perfect dimensions.",
  },
  {
    icon: Package,
    title: "Wholesale Solutions",
    description: "Bulk orders handled with care — competitive pricing for retailers, designers, and exporters.",
  },
  {
    icon: Palette,
    title: "Variety of Colours",
    description: "An extensive palette of dyed fabrics, from classic neutrals to vibrant traditional hues.",
  },
];

const FeaturesSection = () => {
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
          <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">What We Offer</p>
          <h2 className="heading-section text-foreground">Our Expertise</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="group bg-muted/50 p-10 rounded-2xl text-center transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl mb-3 text-foreground">{feature.title}</h3>
              <p className="text-elegant text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
