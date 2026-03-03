import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, Phone, Send } from "lucide-react";
import { sendContactEmail } from "@/lib/emailjs";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", business: "", budget: "", timeline: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    // Send email via EmailJS
    const result = await sendContactEmail(form);

    if (result.success) {
      setSubmitStatus({
        type: 'success',
        message: 'Message sent successfully! We will get back to you soon.'
      });

      // Clear form after successful submission
      setForm({ name: "", business: "", budget: "", timeline: "", message: "" });

      // Also open WhatsApp as backup/additional contact method
      const text = `Name: ${form.name}\nBusiness: ${form.business}\nBudget: ${form.budget}\nTimeline: ${form.timeline}\nMessage: ${form.message}`;
      setTimeout(() => {
        window.open(`https://wa.me/917989342090?text=${encodeURIComponent(text)}`, "_blank");
      }, 1000);
    } else {
      setSubmitStatus({
        type: 'error',
        message: result.error || 'Failed to send message. Please try WhatsApp instead.'
      });

      // Fallback to WhatsApp if email fails
      const text = `Name: ${form.name}\nBusiness: ${form.business}\nBudget: ${form.budget}\nTimeline: ${form.timeline}\nMessage: ${form.message}`;
      window.open(`https://wa.me/917989342090?text=${encodeURIComponent(text)}`, "_blank");
    }

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="section-padding bg-muted/30">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Let's <span className="text-gradient-accent">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Ready to build your dream website? Get in touch today.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Quick contact */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="font-heading font-bold text-xl text-foreground mb-6">Quick Contact</h3>
            <a
              href="https://wa.me/917989342090"
              target="_blank"
              rel="noopener noreferrer"
              className="card-glass p-5 flex items-center gap-4 hover:border-primary/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-heading font-semibold text-foreground text-sm">WhatsApp</p>
                <p className="text-xs text-muted-foreground">Chat with me directly</p>
              </div>
            </a>
            <a
              href="mailto:workmohammedmustafa2k4@gmail.com"
              className="card-glass p-5 flex items-center gap-4 hover:border-primary/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-heading font-semibold text-foreground text-sm">Email</p>
                <p className="text-xs text-muted-foreground">workmohammedmustafa2k4@gmail.com</p>
              </div>
            </a>
            <a
              href="tel:+917989342090"
              className="card-glass p-5 flex items-center gap-4 hover:border-primary/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-heading font-semibold text-foreground text-sm">Call</p>
                <p className="text-xs text-muted-foreground">+91 79893 4209</p>
              </div>
            </a>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-glass p-8 space-y-5"
          >
            <h3 className="font-heading font-bold text-xl text-foreground mb-2">Send an Inquiry</h3>
            {[
              { key: "name", label: "Your Name", type: "text" },
              {
                key: "business",
                label: "Business Type",
                type: "select",
                options: [
                  "Select Business Type",
                  "E-commerce Store",
                  "Corporate/Business Website",
                  "Portfolio/Personal Site",
                  "Blog/News Platform",
                  "Landing Page",
                  "Custom Web Application",
                  "Other"
                ]
              },
              { key: "budget", label: "Budget", type: "text" },
              {
                key: "timeline",
                label: "Timeline",
                type: "select",
                options: [
                  "Select Timeline",
                  "10–15 Days",
                  "1 Month",
                  "2–3 Months",
                  "3+ Months"
                ]
              },
            ].map((f: { key: string; label: string; type: string; options?: string[] }) => (
              <div key={f.key}>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{f.label}</label>
                {f.type === "select" ? (
                  <div className="relative">
                    <select
                      required
                      value={form[f.key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer"
                    >
                      {f.options?.map((opt, i) => (
                        <option key={opt} value={i === 0 ? "" : opt} disabled={i === 0} className="bg-background text-foreground">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <input
                    type={f.type}
                    required
                    value={form[f.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder={f.label}
                  />
                )}
              </div>
            ))}
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Status Message */}
            {submitStatus.type && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-lg text-sm ${submitStatus.type === 'success'
                  ? 'bg-green-500/10 text-green-600 border border-green-500/20'
                  : 'bg-red-500/10 text-red-600 border border-red-500/20'
                  }`}
              >
                {submitStatus.message}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={`btn-accent w-full gap-2 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? (
                <>
                  Sending... <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                </>
              ) : (
                <>
                  Send Message <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
