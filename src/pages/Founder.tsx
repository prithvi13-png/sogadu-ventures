import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import founderImg from "@/assets/founder.jpg";
import fatherImg from "@/assets/father.jpg";
import filmPoster1 from "@/assets/film-poster-1.jpg";
import filmPoster2 from "@/assets/film-poster-2.jpg";
import filmPoster3 from "@/assets/film-poster-3.jpg";
import founderVideo from "@/assets/founder-video.mp4.asset.json";

const films = [
  { title: "The Silent Roots", year: "2024", genre: "Drama", img: filmPoster1 },
  { title: "Malenadu Rain", year: "2023", genre: "Romance", img: filmPoster2 },
  { title: "Echoes of Earth", year: "2025", genre: "Thriller", img: filmPoster3 },
];

const timeline = [
  { year: "1998", event: "Father begins farming in Malenadu" },
  { year: "2015", event: "Surya enters the world of cinema" },
  { year: "2020", event: "Vision for Sogadu Ventures takes shape" },
  { year: "2023", event: "Kadvasa Retreat & Products launched" },
  { year: "2025", event: "Sogadu Creations production house founded" },
];

const FounderPage = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title="Surya Siddharth – Founder of Sogadu Ventures | Actor, Visionary, Entrepreneur"
      description="Meet Surya Siddharth, the visionary founder of Sogadu Ventures. Actor, entrepreneur, and storyteller building a legacy rooted in Malenadu's heritage."
      path="/founder"
    />
    <Navbar />

    {/* Video Hero */}
    <section className="video-hero h-[60vh] flex items-end pb-0">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-40">
        <source src={founderVideo.url} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background" />
    </section>

    {/* Founder intro - overlapping hero */}
    <section className="-mt-40 relative z-10 pb-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-16 items-end">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-6">THE VISIONARY</p>
            <h1 className="font-heading text-5xl md:text-6xl gold-text mb-4">Surya Siddharth</h1>
            <div className="luxury-divider w-16 mb-6" />
            <p className="font-heading text-[10px] tracking-[0.4em] text-muted-foreground/60 mb-8">ACTOR · VISIONARY · ENTREPRENEUR</p>
            <p className="text-muted-foreground/80 leading-[1.9] mb-6">
              A multifaceted artist and entrepreneur, Surya Siddharth wears many hats — actor, storyteller, 
              and visionary leader. With roots deep in the soil of Malenadu and eyes set on the horizon, 
              he bridges the worlds of art, nature, and business with a rare authenticity.
            </p>
            <p className="text-muted-foreground/60 leading-[1.9] text-sm">
              His passion for preserving the legacy of his father while forging new paths in cinema 
              and sustainable business has made him a compelling figure in both the creative and 
              entrepreneurial worlds.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}>
            <div className="relative group">
              <div className="absolute -inset-3 rounded-xl border border-primary/10 group-hover:border-primary/20 transition-colors duration-700" />
              <div className="absolute -inset-6 rounded-xl border border-primary/5 hidden md:block" />
              <img src={founderImg} alt="Surya Siddharth, founder of Sogadu Ventures" className="rounded-lg w-full max-w-sm mx-auto gold-border-glow" width={768} height={1024} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-32 section-gradient-rich">
      <div className="container mx-auto px-6 max-w-3xl">
        <AnimatedSection className="text-center mb-20">
          <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-6">THE JOURNEY</p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-2">A Path of</h2>
          <h2 className="font-heading text-3xl md:text-4xl gold-text">Purpose</h2>
        </AnimatedSection>
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px]" style={{ background: 'linear-gradient(180deg, transparent, hsl(40 50% 54% / 0.2), transparent)' }} />
          {timeline.map((t, i) => (
            <AnimatedSection key={t.year} delay={i * 0.1}>
              <div className={`relative flex items-start gap-10 mb-14 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"} pl-14 md:pl-0`}>
                  <p className="font-heading text-xl gold-text mb-2">{t.year}</p>
                  <p className="text-muted-foreground/70 text-sm leading-relaxed">{t.event}</p>
                </div>
                <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full gold-gradient mt-1 animate-glow-pulse" />
                <div className="flex-1 hidden md:block" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Legacy */}
    <section className="py-32">
      <div className="container mx-auto px-6 max-w-5xl">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-6">THE LEGACY</p>
            <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-2">A Son's</h2>
            <h2 className="font-heading text-4xl md:text-5xl gold-text">Promise</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <blockquote className="relative mb-8">
                <div className="absolute -top-4 -left-2 gold-text text-6xl font-heading opacity-15">"</div>
                <p className="text-foreground/70 leading-[2] italic text-lg relative z-10">
                  This journey is a tribute to my father's dream — a dream he nurtured with every sunrise 
                  on our family land, every seed he planted, every story he told me under the stars.
                </p>
              </blockquote>
              <div className="luxury-divider w-12 mb-8" />
              <p className="text-muted-foreground/60 leading-[1.9] text-sm">
                Growing up in the heartland of Malenadu, Surya was shaped by his father's deep connection 
                to the land and its people. Sogadu Ventures is the living embodiment of that sacred vision.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-5 rounded-full border border-primary/10" />
                <div className="absolute -inset-10 rounded-full border border-primary/5 animate-shimmer" />
                <div className="absolute -inset-16 rounded-full border border-primary/[0.03] hidden md:block" />
                <img src={fatherImg} alt="Father of Surya Siddharth" loading="lazy" width={768} height={768} className="rounded-full w-56 h-56 md:w-72 md:h-72 object-cover gold-border-glow" />
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Filmography */}
    <section className="py-32 section-gradient-rich">
      <div className="container mx-auto px-6 max-w-5xl">
        <AnimatedSection className="text-center mb-16">
          <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-6">FILMOGRAPHY</p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-2">On</h2>
          <h2 className="font-heading text-3xl md:text-4xl gold-text">Screen</h2>
        </AnimatedSection>
        <div className="grid sm:grid-cols-3 gap-8">
          {films.map((f, i) => (
            <AnimatedSection key={f.title} delay={i * 0.12}>
              <div className="glass-card-luxury rounded-lg overflow-hidden group">
                <div className="relative h-80 overflow-hidden">
                  <img src={f.img} alt={`${f.title} - Film by Surya Siddharth`} loading="lazy" width={768} height={1024} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="font-heading text-lg text-foreground mb-1">{f.title}</h3>
                    <div className="luxury-divider w-8 mb-2 group-hover:w-16 transition-all duration-700" />
                    <p className="text-muted-foreground/60 text-xs tracking-wider">{f.year} · {f.genre}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default FounderPage;
