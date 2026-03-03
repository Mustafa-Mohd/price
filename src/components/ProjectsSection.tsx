import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "My Portfolio",
    type: "Personal Portfolio",
    desc: "A professional portfolio website showcasing my web development skills, projects, and services.",
    link: "https://mdmustafa-portfolio.netlify.app/",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Knock On Wood",
    type: "Business Website",
    desc: "A fully responsive business website with modern design and smooth user experience.",
    link: "https://knock-onwood.netlify.app",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "DigiMaterialz",
    type: "Digital Agency Website",
    desc: "A sleek digital agency site with dynamic layouts and professional branding.",
    link: "https://digimaterialz.netlify.app",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Notes Platform",
    type: "Education Platform",
    desc: "An education-focused platform with content management and clean navigation.",
    link: "https://notes-mustafa.netlify.app",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Mustafa Ice Cream",
    type: "Product / Local Business",
    desc: "A vibrant product showcase site for a local business with engaging visuals.",
    link: "https://mustafa-icecream.netlify.app",
    image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&q=80&w=1200",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding bg-muted/30">
    <div className="container-max">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          My <span className="text-gradient-primary">Projects</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">Real projects delivered to real clients. Click to explore live demos.</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
          >
            <div className="aspect-[4/3] w-full overflow-hidden relative">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
              <img
                src={p.image}
                alt={p.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {i === 0 && (
                <div className="absolute top-3 right-3 z-20 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded shadow-lg uppercase tracking-wider">
                  Featured
                </div>
              )}
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold tracking-wider uppercase text-primary bg-primary/10 px-2 py-1 rounded-md line-clamp-1">{p.type}</span>
              </div>
              <h3 className="font-heading font-bold text-lg mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-1">{p.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-5 line-clamp-3 flex-grow">{p.desc}</p>

              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full text-xs h-9"
              >
                Live Preview <ExternalLink className="w-3.5 h-3.5 ml-2" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
