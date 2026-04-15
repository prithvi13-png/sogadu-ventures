import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import ParallaxImage from "@/components/ParallaxImage";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import productsImg from "@/assets/products.jpg";
import gheeImg from "@/assets/ghee-closeup.jpg";
import honeyImg from "@/assets/honey-closeup.jpg";
import farmImg from "@/assets/farm-landscape.jpg";
import productsVideo from "@/assets/products-video.mp4.asset.json";

const products = [
  {
    name: "Wild Forest Honey",
    desc: "Hand-harvested from the dense forests of Malenadu. Unprocessed, raw, and bursting with natural enzymes and antioxidants that nature intended.",
    img: honeyImg,
    benefits: ["100% Raw & Unprocessed", "Rich in Antioxidants", "Boosts Immunity", "Natural Energy Source"],
  },
  {
    name: "A2 Cow Ghee",
    desc: "Made from the milk of indigenous Malnad Gidda cows using the traditional bilona method. Pure, golden, and deeply nourishing — the way it was always meant to be.",
    img: gheeImg,
    benefits: ["Bilona Method", "A2 Protein Rich", "Ayurvedic Benefits", "Improves Digestion"],
  },
];

const ProductsPage = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title="Sogadu Products – Pure Organic Wild Honey & A2 Cow Ghee from Malenadu"
      description="Premium organic products from Sogadu farms. Wild forest honey and A2 cow ghee made with traditional bilona method from indigenous Malnad Gidda cows."
      path="/ventures/products"
    />
    <Navbar />

    {/* Video Hero */}
    <section className="video-hero h-[80vh] flex items-center justify-center">
      <video autoPlay muted loop playsInline poster={productsImg} className="absolute inset-0 w-full h-full object-cover">
        <source src={productsVideo.url} type="video/mp4" />
      </video>
      <div className="absolute inset-0 hero-overlay" />
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} className="relative z-10 text-center px-6">
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 0.3 }} className="luxury-divider w-20 mx-auto mb-8" />
        <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-6">FARM TO TABLE</p>
        <h1 className="font-heading text-5xl md:text-7xl gold-text mb-4">Sogadu Products</h1>
        <div className="luxury-divider w-16 mx-auto mb-6" />
        <p className="text-foreground/60 max-w-md mx-auto text-sm">Pure. Organic. Rooted in tradition.</p>
      </motion.div>
    </section>

    {/* Products with images */}
    <section className="py-32">
      <div className="container mx-auto px-6 max-w-6xl space-y-32">
        {products.map((p, i) => (
          <AnimatedSection key={p.name}>
            <div className={`grid md:grid-cols-2 gap-16 items-center`}>
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <div className="relative rounded-lg overflow-hidden gold-border-glow group">
                  <img src={p.img} alt={`${p.name} from Sogadu organic farms`} loading="lazy" width={1024} height={1024} className="w-full h-80 md:h-[450px] object-cover transition-transform duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                </div>
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <p className="font-heading text-[10px] tracking-[0.5em] text-primary/70 mb-4">PRODUCT {String(i + 1).padStart(2, '0')}</p>
                <h2 className="font-heading text-3xl md:text-4xl gold-text mb-4">{p.name}</h2>
                <div className="luxury-divider w-12 mb-6" />
                <p className="text-muted-foreground/80 leading-[1.9] mb-10">{p.desc}</p>
                <div className="grid grid-cols-2 gap-4">
                  {p.benefits.map((b) => (
                    <div key={b} className="glass-card-luxury rounded-sm px-5 py-4 text-center hover:border-primary/25 transition-all duration-500">
                      <span className="text-foreground/80 text-xs tracking-wider font-heading">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>

    <ParallaxImage src={farmImg} alt="Organic farm landscape in Malenadu" className="h-[60vh]" />

    {/* Farm Story */}
    <section className="py-32">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <AnimatedSection>
          <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-8">OUR FARM</p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-3">From Our Land,</h2>
          <h2 className="font-heading text-3xl md:text-4xl gold-text mb-8">With Love</h2>
          <div className="luxury-divider w-16 mx-auto mb-8" />
          <p className="text-muted-foreground/80 leading-[1.9] mb-12">
            Our products are born in the rich, fertile soil of Malenadu — where generations have farmed 
            with respect for the earth. Every jar carries the purity of our heritage.
          </p>
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[{ num: "100%", label: "Organic" }, { num: "0", label: "Chemicals" }, { num: "3rd", label: "Generation" }].map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-heading text-3xl gold-text mb-2">{s.num}</p>
                <div className="luxury-divider w-6 mx-auto mb-2" />
                <p className="text-muted-foreground/60 text-[10px] tracking-[0.3em]">{s.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>

    <Footer />
  </div>
);

export default ProductsPage;
