import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import SEOHead from "@/components/SEOHead";
import creationsImg from "@/assets/creations.jpg";
import creationsVideo from "@/assets/creations-video.mp4.asset.json";

const ComingSoonPage = () => (
  <div className="min-h-screen bg-background relative overflow-hidden">
    <SEOHead title="Sogadu Creations – Coming Soon" description="Sogadu Creations production house — crafting powerful cinematic stories rooted in heritage. Coming soon." path="/ventures/creations" />
    <Navbar />

    {/* Video background */}
    <video autoPlay muted loop playsInline poster={creationsImg} className="absolute inset-0 w-full h-full object-cover opacity-30">
      <source src={creationsVideo.url} type="video/mp4" />
    </video>
    <div className="absolute inset-0 bg-background/70" />
    <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />

    {/* Particles */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${1 + Math.random() * 3}px`,
            height: `${1 + Math.random() * 3}px`,
            background: `hsl(40 50% 54% / ${0.1 + Math.random() * 0.3})`,
          }}
          animate={{ opacity: [0, 1, 0], y: [0, -80, -160] }}
          transition={{ duration: 4 + Math.random() * 5, repeat: Infinity, delay: Math.random() * 4 }}
        />
      ))}
    </div>

    <div className="relative z-10 flex items-center justify-center min-h-screen px-6">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5 }} className="text-center">
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.3 }} className="luxury-divider w-20 mx-auto mb-10" />
        <p className="font-heading text-[10px] tracking-[0.6em] text-primary/60 mb-8">SOGADU CREATIONS</p>
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl gold-text mb-6">
          Crafting Stories
        </h1>
        <h2 className="font-heading text-3xl md:text-5xl text-foreground/40 mb-8">
          Soon…
        </h2>
        <div className="luxury-divider w-24 mx-auto mb-8" />
        <p className="text-muted-foreground/50 max-w-md mx-auto mb-10 text-sm leading-relaxed">
          Our production house is preparing to bring powerful stories to life. Every frame will carry the soul of our roots.
        </p>
        <motion.div
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="luxury-divider w-20 mx-auto"
        />
      </motion.div>
    </div>
  </div>
);

export default ComingSoonPage;
