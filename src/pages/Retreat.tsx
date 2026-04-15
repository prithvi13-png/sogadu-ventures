import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import ParallaxImage from "@/components/ParallaxImage";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import retreatImg from "@/assets/retreat.jpg";
import retreatInterior from "@/assets/retreat-interior.jpg";
import aerialForest from "@/assets/aerial-forest.jpg";
import retreatVideo from "@/assets/retreat-video.mp4.asset.json";

const experiences = [
  { icon: "🌧️", title: "Rain & Mist", desc: "Wake up to the symphony of Malenadu rain on your wooden roof." },
  { icon: "🌿", title: "Forest Walks", desc: "Guided walks through ancient forests teeming with biodiversity." },
  { icon: "🕯️", title: "Wellness", desc: "Traditional Ayurvedic therapies and meditation in nature's lap." },
  { icon: "🍽️", title: "Farm Cuisine", desc: "Meals crafted from organic ingredients grown on our own land." },
  { icon: "🦋", title: "Wildlife", desc: "Encounter rare birds, butterflies, and wildlife in their natural habitat." },
  { icon: "⛰️", title: "Trekking", desc: "Explore hidden trails, waterfalls, and scenic viewpoints of the Western Ghats." },
];

const gallery = [
  { img: retreatImg, alt: "Luxury wooden forest retreat hut in misty Malenadu rainforest" },
  { img: retreatInterior, alt: "Premium wooden retreat interior with panoramic forest views" },
  { img: aerialForest, alt: "Aerial view of lush Western Ghats forest surrounding the retreat" },
];

const RetreatPage = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title="Kadvasa Retreat – Luxury Forest Stay in Hosanagara, Malenadu"
      description="Experience luxury forest living at Sogadu Kadvasa Retreat. Handcrafted wooden huts, Ayurvedic wellness, organic cuisine in the heart of Western Ghats."
      path="/ventures/retreat"
    />
    <Navbar />

    {/* Video Hero */}
    <section className="video-hero h-[85vh] flex items-center justify-center">
      <video autoPlay muted loop playsInline poster={retreatImg} className="absolute inset-0 w-full h-full object-cover">
        <source src={retreatVideo.url} type="video/mp4" />
      </video>
      <div className="absolute inset-0 hero-overlay" />
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} className="relative z-10 text-center px-6">
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 0.3 }} className="luxury-divider w-20 mx-auto mb-10" />
        <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-6">HOSANAGARA, MALENADU</p>
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl gold-text mb-4">Kadvasa</h1>
        <h2 className="font-heading text-3xl md:text-5xl text-foreground/60 mb-6">Retreat</h2>
        <div className="luxury-divider w-16 mx-auto mb-6" />
        <p className="text-foreground/50 max-w-md mx-auto text-sm">Where the forest whispers and the rain sings</p>
      </motion.div>
    </section>

    {/* About */}
    <section className="py-32">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <AnimatedSection>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-3">A Sanctuary</h2>
          <h2 className="font-heading text-3xl md:text-4xl gold-text mb-8">in the Wild</h2>
          <div className="luxury-divider w-16 mx-auto mb-8" />
          <p className="text-muted-foreground/80 leading-[2]">
            Nestled deep in the Western Ghats, Sogadu Kadvasa Retreat is a luxury forest escape built with 
            locally sourced wood and designed to blend seamlessly with nature. Each hut is a private world 
            of warmth, silence, and connection — surrounded by ancient trees, misty valleys, and the timeless 
            rhythm of Malenadu rain.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* Gallery */}
    <section className="py-12">
      <div className="container mx-auto px-6 max-w-6xl">
        <AnimatedSection className="text-center mb-16">
          <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-6">GALLERY</p>
          <h2 className="font-heading text-3xl gold-text">Glimpses of Paradise</h2>
        </AnimatedSection>
        <div className="grid md:grid-cols-3 gap-5">
          {gallery.map((g, i) => (
            <AnimatedSection key={i} delay={i * 0.12}>
              <div className="relative overflow-hidden rounded-lg gold-border-glow group cursor-pointer h-72 md:h-96">
                <img src={g.img} alt={g.alt} loading="lazy" width={1024} height={768} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors duration-700 flex items-center justify-center">
                  <motion.div className="w-14 h-14 border border-primary/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100">
                    <span className="text-primary text-xl">+</span>
                  </motion.div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Experience */}
    <section className="py-32 section-gradient-rich">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-20">
          <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-6">THE EXPERIENCE</p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-2">Immerse</h2>
          <h2 className="font-heading text-3xl md:text-4xl gold-text">Yourself</h2>
        </AnimatedSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {experiences.map((e, i) => (
            <AnimatedSection key={e.title} delay={i * 0.1}>
              <div className="glass-card-luxury rounded-lg p-8 text-center hover:border-primary/25 transition-all duration-500 group">
                <span className="text-4xl mb-6 block group-hover:scale-125 transition-transform duration-500">{e.icon}</span>
                <h3 className="font-heading text-xs tracking-[0.25em] text-foreground mb-3">{e.title}</h3>
                <div className="luxury-divider w-6 mx-auto mb-3 opacity-40" />
                <p className="text-muted-foreground/60 text-xs leading-relaxed">{e.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <ParallaxImage src={aerialForest} alt="Panoramic Western Ghats landscape" className="h-[50vh]" />

    <Footer />
  </div>
);

export default RetreatPage;
