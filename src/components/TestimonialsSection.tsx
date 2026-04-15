import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "The Kadvasa Retreat was nothing short of magical. Waking up to mist-covered hills and the sound of rain — pure bliss.",
    name: "Aditi Sharma",
    role: "Travel Writer",
  },
  {
    quote: "The ghee from Sogadu is the purest I've ever tasted. You can feel the tradition and care in every spoonful.",
    name: "Dr. Ramesh Kulkarni",
    role: "Ayurvedic Practitioner",
  },
  {
    quote: "Surya's vision for Sogadu Ventures is deeply inspiring. This is what conscious entrepreneurship looks like.",
    name: "Meera Nair",
    role: "Sustainability Consultant",
  },
];

const TestimonialsSection = () => (
  <section className="py-32 md:py-40 section-gradient-rich">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-8">TESTIMONIALS</p>
        <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-2">Voices of Our</h2>
        <h2 className="font-heading text-3xl md:text-4xl gold-text">Community</h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          >
            <div className="glass-card-luxury rounded-lg p-10 h-full flex flex-col justify-between group hover:border-primary/25 transition-all duration-700">
              <div>
                <div className="gold-text text-4xl mb-6 font-heading opacity-30">"</div>
                <p className="text-foreground/60 text-sm leading-[1.9] italic mb-8">{t.quote}</p>
              </div>
              <div>
                <div className="luxury-divider w-8 mb-4" />
                <p className="text-foreground/80 text-sm font-heading tracking-wider">{t.name}</p>
                <p className="text-muted-foreground/40 text-[10px] tracking-[0.3em] mt-1">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
