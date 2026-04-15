import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-primary/5 py-20 bg-background">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-16 mb-16">
        <div>
          <h3 className="font-heading text-lg tracking-[0.4em] gold-text mb-6">SOGADU</h3>
          <div className="luxury-divider w-10 mb-6" />
          <p className="text-muted-foreground/50 text-sm leading-[1.8] max-w-xs">
            A legacy reimagined — transforming vision into reality across nature, wellness, and creativity.
          </p>
        </div>
        <div>
          <h4 className="font-heading text-[10px] tracking-[0.4em] text-foreground/50 mb-6">EXPLORE</h4>
          <div className="flex flex-col gap-4">
            {[
              { label: "Home", path: "/" },
              { label: "Ventures", path: "/ventures" },
              { label: "Founder", path: "/founder" },
              { label: "Contact", path: "/contact" },
            ].map((l) => (
              <Link key={l.path} to={l.path} className="text-muted-foreground/40 text-sm hover:text-primary transition-colors duration-500 tracking-wider">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading text-[10px] tracking-[0.4em] text-foreground/50 mb-6">VENTURES</h4>
          <div className="flex flex-col gap-4">
            <Link to="/ventures/retreat" className="text-muted-foreground/40 text-sm hover:text-primary transition-colors duration-500 tracking-wider">Kadvasa Retreat</Link>
            <Link to="/ventures/products" className="text-muted-foreground/40 text-sm hover:text-primary transition-colors duration-500 tracking-wider">Sogadu Products</Link>
            <Link to="/ventures/creations" className="text-muted-foreground/40 text-sm hover:text-primary transition-colors duration-500 tracking-wider">Sogadu Creations</Link>
          </div>
        </div>
      </div>
      <div className="luxury-divider w-full mb-8" />
      <div className="text-center">
        <p className="text-muted-foreground/30 text-[10px] tracking-[0.4em]">
          © {new Date().getFullYear()} SOGADU VENTURES · ALL RIGHTS RESERVED
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
