import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import retreatImg from "@/assets/retreat.jpg";
import productsImg from "@/assets/products.jpg";
import creationsImg from "@/assets/creations.jpg";

const venturesVideo = "/ventures-video.mp4";

const ventures = [
  {
    title: "Sogadu Kadvasa Retreat",
    subtitle: "Forest Luxury in Malenadu",
    desc: "A luxury forest retreat nestled in the heart of Hosanagara, where wooden huts meet misty forests and the rhythm of rain becomes your lullaby.",
    img: retreatImg,
    link: "/ventures/retreat",
    ready: true,
  },
  {
    title: "Sogadu Products",
    subtitle: "Pure. Organic. Rooted.",
    desc: "From our farms to your table — premium organic honey and A2 cow ghee crafted with ancestral wisdom and modern purity standards.",
    img: productsImg,
    link: "/ventures/products",
    ready: true,
  },
  {
    title: "Sogadu Creations",
    subtitle: "Stories That Move",
    desc: "A cinematic production house where every frame is a canvas and every story carries the soul of our roots.",
    img: creationsImg,
    link: "/ventures/creations",
    ready: false,
  },
];

const VenturesPage = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title="Our Ventures – Sogadu Retreats, Organic Products & Film Productions"
      description="Explore Sogadu Ventures — luxury forest retreats, premium organic products, and cinematic storytelling rooted in the heritage of Malenadu, Karnataka."
      path="/ventures"
    />
    <Navbar />

    {/* Video Hero */}
    <section className="video-hero h-[70vh] flex items-center justify-center">
      <video autoPlay muted loop playsInline poster={retreatImg} className="absolute inset-0 w-full h-full object-cover">
        <source src={venturesVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 hero-overlay" />
      <div className="relative z-10 text-center px-6">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="luxury-divider w-24 mx-auto mb-8"
          />
          <p className="font-heading text-xs tracking-[0.5em] text-primary/80 mb-6">DISCOVER</p>
          <h1 className="font-heading text-5xl md:text-7xl gold-text mb-6">Our Ventures</h1>
          <p className="text-foreground/70 max-w-lg mx-auto text-sm leading-relaxed">
            Three pillars of excellence — each a reflection of our commitment to quality, nature, and storytelling.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="luxury-divider w-24 mx-auto mt-8"
          />
        </motion.div>
      </div>
    </section>

    {/* Ventures */}
    <section className="py-32">
      <div className="container mx-auto px-6 space-y-24 max-w-6xl">
        {ventures.map((v, i) => (
          <AnimatedSection key={v.title} delay={i * 0.1}>
            <Link to={v.link} className="group block">
              <div className="glass-card-luxury rounded-lg overflow-hidden grid md:grid-cols-2">
                <div className={`relative h-80 md:h-[500px] overflow-hidden ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <img
                    src={v.img}
                    alt={v.title}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-transparent" />
                  {!v.ready && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/70">
                      <div className="text-center">
                        <span className="font-heading text-sm tracking-[0.3em] text-primary animate-shimmer block mb-2">COMING SOON</span>
                        <div className="luxury-divider w-16 mx-auto" />
                      </div>
                    </div>
                  )}
                </div>
                <div className={`p-10 md:p-16 flex flex-col justify-center ${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <p className="font-heading text-[10px] tracking-[0.5em] text-primary/70 mb-4 uppercase">{v.subtitle}</p>
                  <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">{v.title}</h2>
                  <div className="luxury-divider w-12 mb-6 group-hover:w-24 transition-all duration-700" />
                  <p className="text-muted-foreground text-sm leading-[1.8] mb-8">{v.desc}</p>
                  <span className="text-primary text-xs tracking-[0.3em] font-heading group-hover:tracking-[0.5em] transition-all duration-500">
                    {v.ready ? "EXPLORE →" : "STAY TUNED →"}
                  </span>
                </div>
              </div>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </section>

    <Footer />
  </div>
);

export default VenturesPage;
