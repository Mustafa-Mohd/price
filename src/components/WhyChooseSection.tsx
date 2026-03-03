import { motion } from "framer-motion";
import { Code, Blocks, Paintbrush, Zap, HeadsetIcon } from "lucide-react";

const points = [
  { icon: Code, title: "Full Stack Development", desc: "End-to-end web solutions from frontend to backend." },
  { icon: Blocks, title: "Scalable Architecture", desc: "Built to grow with your business needs." },
  { icon: Paintbrush, title: "Clean & Professional UI", desc: "Modern designs that convert visitors to customers." },
  { icon: Zap, title: "Fast Delivery", desc: "Launch-ready websites in as little as 3 days." },
  { icon: HeadsetIcon, title: "Long-Term Support", desc: "Continued assistance after deployment." },
];

const WhyChooseSection = () => (
  <section className="section-padding bg-muted/30">
    <div className="container-max">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          Why Choose <span className="text-gradient-primary">Me</span>
        </h2>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {points.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card-glass p-6 text-center hover:border-primary/30 transition-all group"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <p.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-sm mb-1 text-foreground">{p.title}</h3>
            <p className="text-xs text-muted-foreground">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseSection;
