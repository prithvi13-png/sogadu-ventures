import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import TestimonialsSection from "@/components/TestimonialsSection";
import ParallaxImage from "@/components/ParallaxImage";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import heroVideo from "@/assets/hero-video.mp4.asset.json";
import heroBg from "@/assets/hero-bg.jpg";
import retreatImg from "@/assets/retreat.jpg";
import productsImg from "@/assets/products.jpg";
import creationsImg from "@/assets/creations.jpg";
import aerialForest from "@/assets/aerial-forest.jpg";
import retreatInterior from "@/assets/retreat-interior.jpg";

const ventures = [
  { title: "Sogadu Kadvasa Retreat", desc: "A luxury forest retreat nestled in the heart of Malenadu, where nature meets serenity.", img: retreatImg, link: "/ventures/retreat" },
  { title: "Sogadu Products", desc: "Pure, organic farm-to-table products crafted with ancestral wisdom and love.", img: productsImg, link: "/ventures/products" },
  { title: "Sogadu Creations", desc: "A cinematic production house crafting stories that move hearts and minds.", img: creationsImg, link: "/ventures/creations" },
];

const values = [
  { icon: "🌱", title: "Rooted in Nature", desc: "Every venture begins with respect for the earth and its gifts." },
  { icon: "✨", title: "Premium Quality", desc: "Uncompromising standards in everything we create and deliver." },
  { icon: "🏛️", title: "Legacy Driven", desc: "Built on the sacred dreams and values of past generations." },
  { icon: "🤝", title: "Community First", desc: "Empowering local artisans, farmers, and storytellers." },
];

const Index = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title="Sogadu Ventures – A Legacy Reimagined | Luxury Retreats & Organic Products"
      description="Sogadu Ventures transforms vision into reality across luxury forest retreats in Malenadu, organic A2 ghee & wild honey, and cinematic storytelling."
      path="/"
    />
    <Navbar />

    {/* Cinematic Video Hero */}
    <section className="video-hero h-screen flex items-center justify-center">
      <video autoPlay muted loop playsInline poster={heroBg} className="absolute inset-0 w-full h-full object-cover">
        <source src={heroVideo.url} type="video/mp4" />
      </video>
      <div className="absolute inset-0 hero-overlay" />

      {/* Decorative elements */}
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }} className="absolute top-1/4 right-[15%] w-48 h-48 border border-primary/[0.06] rounded-full hidden lg:block" />
      <motion.div animate={{ rotate: -360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="absolute bottom-1/3 left-[10%] w-32 h-32 border border-primary/[0.04] rounded-full hidden lg:block" />
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background/50 to-transparent" />

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.5 }}>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.3 }} className="luxury-divider w-20 mx-auto mb-10" />
          <p className="font-heading text-[10px] md:text-xs tracking-[0.6em] text-primary/70 mb-8">EST. MALENADU, KARNATAKA</p>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-[6rem] tracking-[0.1em] gold-text mb-6 leading-[1.1]">
            Sogadu Ventures
          </h1>
          <p className="font-heading text-base md:text-lg tracking-[0.3em] text-foreground/60 mb-4">
            A Legacy Reimagined
          </p>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.8 }} className="luxury-divider w-20 mx-auto mb-8" />
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 1 }} className="text-muted-foreground/70 text-sm max-w-md mx-auto mb-12 leading-relaxed">
          Transforming vision into reality across nature, wellness, and creativity
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.4 }} className="flex flex-col sm:flex-row gap-5 justify-center">
          <Link to="/ventures" className="luxury-btn">EXPLORE VENTURES</Link>
          <Link to="/founder" className="luxury-btn-outline">OUR STORY</Link>
        </motion.div>
      </div>

      <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }} className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <div className="w-5 h-9 border border-primary/30 rounded-full flex justify-center pt-2">
          <motion.div animate={{ opacity: [0.3, 1, 0.3], y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="w-0.5 h-2 bg-primary/60 rounded-full" />
        </div>
      </motion.div>
    </section>

    {/* About with Values */}
    <section className="py-32 md:py-40">
      <div className="container mx-auto px-6">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-24">
          <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-8">ABOUT US</p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-4">Where Heritage</h2>
          <h2 className="font-heading text-4xl md:text-5xl gold-text mb-8">Meets Vision</h2>
          <div className="luxury-divider w-16 mx-auto mb-8" />
          <p className="text-muted-foreground/80 leading-[1.9] text-base">
            Sogadu Ventures is a legacy-driven enterprise rooted in the lush landscapes of Malenadu, Karnataka. 
            Born from a deep respect for tradition and an unwavering belief in innovation, we bring together 
            the finest of nature, wellness, and storytelling under one roof.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {values.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.12}>
              <div className="glass-card-luxury rounded-lg p-8 text-center h-full group hover:border-primary/25 transition-all duration-700 animate-glow-pulse" style={{ animationDelay: `${i * 0.5}s` }}>
                <span className="text-4xl mb-6 block group-hover:scale-125 transition-transform duration-500">{v.icon}</span>
                <h3 className="font-heading text-xs tracking-[0.25em] text-foreground mb-3">{v.title}</h3>
                <div className="luxury-divider w-8 mx-auto mb-3 opacity-50" />
                <p className="text-muted-foreground/70 text-xs leading-relaxed">{v.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="py-24 border-y border-primary/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-5xl mx-auto">
          <AnimatedCounter end={50} suffix="+" label="Acres of Farmland" />
          <AnimatedCounter end={3} label="Ventures" />
          <AnimatedCounter end={100} suffix="%" label="Organic" />
          <AnimatedCounter end={25} suffix="+" label="Years of Legacy" />
        </div>
      </div>
    </section>

    {/* Parallax */}
    <ParallaxImage src={aerialForest} alt="Aerial view of Malenadu forests" className="h-[60vh]" speed={0.4} />

    {/* Ventures */}
    <section className="py-32 md:py-40 section-gradient-rich">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-20">
          <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-8">OUR VENTURES</p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-2">Three Pillars of</h2>
          <h2 className="font-heading text-4xl md:text-5xl gold-text">Excellence</h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {ventures.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.15}>
              <Link to={v.link} className="group block h-full">
                <div className="glass-card-luxury rounded-lg overflow-hidden h-full transition-all duration-700 group-hover:border-primary/25">
                  <div className="relative h-80 overflow-hidden">
                    <img src={v.img} alt={v.title} loading="lazy" width={1024} height={1024} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="font-heading text-xl text-foreground mb-2">{v.title}</h3>
                      <div className="luxury-divider w-8 group-hover:w-20 transition-all duration-700" />
                    </div>
                  </div>
                  <div className="p-8">
                    <p className="text-muted-foreground/70 text-sm leading-relaxed mb-6">{v.desc}</p>
                    <span className="text-primary text-[10px] tracking-[0.4em] font-heading group-hover:tracking-[0.6em] transition-all duration-500">
                      DISCOVER →
                    </span>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Interior showcase */}
    <section className="py-32 md:py-40">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <div className="relative rounded-lg overflow-hidden gold-border-glow">
              <img src={retreatInterior} alt="Luxury retreat interior with forest view" loading="lazy" width={1024} height={768} className="w-full h-80 md:h-[550px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <p className="font-heading text-[10px] tracking-[0.5em] text-primary/70 mb-2">KADVASA RETREAT</p>
                <p className="text-foreground/80 text-sm font-heading">Where luxury meets the wild</p>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-8">THE EXPERIENCE</p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-3">Crafted for the</h2>
            <h2 className="font-heading text-3xl md:text-4xl gold-text mb-8">Extraordinary</h2>
            <div className="luxury-divider w-12 mb-8" />
            <p className="text-muted-foreground/80 leading-[1.9] mb-8">
              Every detail at Sogadu is intentional — from the locally sourced wooden architecture 
              to the organic meals prepared from our own farms. We believe luxury isn't about excess; 
              it's about meaningful, soulful experiences.
            </p>
            <div className="space-y-5">
              {["Handcrafted wooden huts", "Farm-to-table organic cuisine", "Ayurvedic wellness rituals", "Guided forest immersions"].map((item, i) => (
                <motion.div key={item} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.12 }} className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full gold-gradient flex-shrink-0" />
                  <span className="text-foreground/70 text-sm tracking-wide">{item}</span>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    <TestimonialsSection />

    {/* Legacy */}
    <section className="py-32 md:py-40 section-gradient-rich">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <AnimatedSection>
          <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-8">THE LEGACY</p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-3">Built on a</h2>
          <h2 className="font-heading text-4xl md:text-5xl gold-text mb-10">Father's Dream</h2>
          <div className="max-w-2xl mx-auto">
            <blockquote className="relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 gold-text text-7xl font-heading opacity-15">"</div>
              <p className="text-foreground/70 leading-[2] text-lg italic relative z-10 mb-8">
                Every tree we plant, every story we tell, every life we touch — it all begins with a promise 
                made to a father whose vision was bigger than any one lifetime.
              </p>
            </blockquote>
            <div className="luxury-divider w-16 mx-auto mb-8" />
            <p className="text-muted-foreground/60 leading-[1.9] text-sm">
              Sogadu Ventures was born not in a boardroom, but in the red soil of Malenadu — in the quiet 
              conversations between a father and son under the shade of areca palms.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* CTA */}
    <section className="py-32 text-center">
      <AnimatedSection>
        <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-8">JOIN THE JOURNEY</p>
        <h2 className="font-heading text-3xl md:text-5xl text-foreground mb-4">Experience the</h2>
        <h2 className="font-heading text-3xl md:text-5xl gold-text mb-10">Sogadu Way</h2>
        <Link to="/contact" className="luxury-btn">GET IN TOUCH</Link>
      </AnimatedSection>
    </section>

    <Footer />
  </div>
);

export default Index;
