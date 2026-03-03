import { motion } from "framer-motion";
import { MessageSquare, Palette, Code2, TestTube, Rocket, HeadsetIcon } from "lucide-react";

const steps = [
  { icon: MessageSquare, title: "Requirement Discussion", num: "01" },
  { icon: Palette, title: "Design & Approval", num: "02" },
  { icon: Code2, title: "Development", num: "03" },
  { icon: TestTube, title: "Testing", num: "04" },
  { icon: Rocket, title: "Deployment", num: "05" },
  { icon: HeadsetIcon, title: "Support", num: "06" },
];

const ProcessSection = () => (
  <section id="process" className="section-padding">
    <div className="container-max">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          My <span className="text-gradient-primary">Process</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">A streamlined workflow from concept to launch.</p>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={s.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card-glass p-8 group hover:border-primary/30 transition-all relative overflow-hidden"
          >
            <span className="absolute top-4 right-4 text-5xl font-heading font-bold text-primary/10 group-hover:text-primary/20 transition-colors">{s.num}</span>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <s.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-foreground">{s.title}</h3>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProcessSection;
