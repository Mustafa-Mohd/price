import { motion } from "framer-motion";
import { Code2, Layers, Rocket } from "lucide-react";

const highlights = [
  { icon: Code2, title: "Clean Code", desc: "Maintainable, well-structured codebase" },
  { icon: Layers, title: "Full Stack", desc: "Frontend, Backend & Admin Panels" },
  { icon: Rocket, title: "Fast Delivery", desc: "Launch-ready in 3–10 days" },
];

const AboutSection = () => (
  <section id="about" className="section-padding">
    <div className="container-max">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
          About <span className="text-gradient-primary">Me</span>
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          I build complete full-stack business websites including frontend, backend, and admin dashboards. From idea to launch, everything is handled professionally with clean design and scalable architecture.
        </p>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-6">
        {highlights.map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="card-glass p-8 text-center hover:border-primary/30 transition-colors group"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
              <h.icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">{h.title}</h3>
            <p className="text-sm text-muted-foreground">{h.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
