import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

const packages = [
  {
    name: "Starter",
    price: "₹14,999",
    popular: false,
    delivery: "5–7 Days",
    features: [
      "Static Website (1–3 Pages)",
      "Mobile Responsive Design",
      "Contact Form Integration",
      "Contact Information Display",
      "Fast Loading Speed",
      "Modern UI/UX Design",
    ],
  },
  {
    name: "Business",
    price: "₹49,999",
    popular: true,
    delivery: "25-30 Days",
    features: [
      "Frontend (4–7 Pages)",
      "Custom Backend",
      "Admin Dashboard",
      "Database + API Integration",
      "Authentication System",
      "WhatsApp Integration",
      "SEO Optimized",
      "1 Week Support",
    ],
  },
  {
    name: "Premium",
    price: "₹89,999",
    popular: false,
    delivery: "2-3 Months",
    features: [
      "Fully Custom Frontend",
      "Advanced Backend Architecture",
      "Complete Admin Dashboard",
      "Payment Integration",
      "Role-Based Access System",
      "API Development",
      "Database Design",
      "Google Analytics Integration",
      "User Tracking & Analytics",
      "30 Days Technical Support",
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
      duration: 0.6,
    },
  },
};

const featureVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.4,
    },
  }),
};

const PricingSection = () => (
  <section id="pricing" className="section-padding relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
    </div>

    <div className="container-max">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center mb-16"
      >
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Transparent <span className="text-gradient-accent">Pricing</span>
        </motion.h2>
        <motion.p
          className="text-muted-foreground max-w-xl mx-auto text-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          Choose the package that fits your business needs. No hidden fees.
        </motion.p>
      </motion.div>

      <motion.div
        className="grid md:grid-cols-3 gap-6 lg:gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {packages.map((pkg, i) => (
          <motion.div
            key={pkg.name}
            variants={cardVariants}
            whileHover={{
              y: -8,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            className={`card-glass relative flex flex-col p-8 hover:border-primary/40 transition-all duration-300 group ${pkg.popular ? "border-primary/50 glow-primary scale-[1.02] md:scale-[1.05]" : ""
              }`}
          >
            {pkg.popular && (
              <motion.div
                className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full px-4 py-1 text-xs font-bold shadow-lg"
                style={{ backgroundImage: "var(--gradient-accent)", color: "hsl(var(--accent-foreground))" }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              >
                <Star className="w-3 h-3" /> Most Popular
              </motion.div>
            )}

            <motion.h3
              className="font-heading font-bold text-xl mb-1 text-foreground"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              {pkg.name} Package
            </motion.h3>

            <motion.p
              className="text-xs text-muted-foreground mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Delivery: {pkg.delivery}
            </motion.p>

            <motion.div
              className="mb-6"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring", stiffness: 150 }}
            >
              <span className="text-4xl font-heading font-bold text-gradient-primary">{pkg.price}</span>
            </motion.div>

            <ul className="space-y-3 mb-8 flex-1">
              {pkg.features.map((f, idx) => (
                <motion.li
                  key={f}
                  className="flex items-start gap-2.5 text-sm text-secondary-foreground"
                  custom={idx}
                  variants={featureVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                  {f}
                </motion.li>
              ))}
            </ul>

            <motion.a
              href={`https://wa.me/917989342090?text=${encodeURIComponent(`Hi, I'm interested in the ${pkg.name} Package (${pkg.price})`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.a>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default PricingSection;
