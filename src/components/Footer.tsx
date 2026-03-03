import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/50 bg-muted/20">
    <div className="container-max px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid sm:grid-cols-3 gap-8">
        <div>
          <h3 className="font-heading font-bold text-lg text-gradient-primary mb-3">Mustafa Web Solutions</h3>
          <p className="text-sm text-muted-foreground">Building complete full-stack web solutions for modern businesses.</p>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-sm text-foreground mb-3">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {["About", "Projects", "Pricing", "Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-sm text-foreground mb-3">Follow Me</h4>
          <div className="flex gap-3">
            {[Github, Linkedin, Twitter, Instagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border/50 mt-8 pt-8 text-center">
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Mustafa Web Solutions. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
