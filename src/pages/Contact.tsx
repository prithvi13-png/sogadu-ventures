import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import contactVideo from "@/assets/contact-video.mp4.asset.json";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Contact Sogadu Ventures – Get in Touch for Retreats & Partnerships"
        description="Reach out to Sogadu Ventures for retreat bookings, product inquiries, or collaboration opportunities."
        path="/contact"
      />
      <Navbar />

      {/* Video hero */}
      <section className="video-hero h-[50vh] flex items-center justify-center">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-30">
          <source src={contactVideo.url} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="relative z-10 text-center px-6">
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 0.3 }} className="luxury-divider w-20 mx-auto mb-8" />
          <p className="font-heading text-[10px] tracking-[0.6em] text-primary/70 mb-6">GET IN TOUCH</p>
          <h1 className="font-heading text-5xl md:text-6xl gold-text mb-4">Contact Us</h1>
          <div className="luxury-divider w-16 mx-auto mb-4" />
          <p className="text-muted-foreground/60 text-sm">Let's create something extraordinary together.</p>
        </motion.div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 max-w-2xl">
          <AnimatedSection>
            <form className="glass-card-luxury rounded-lg p-10 md:p-14 space-y-8">
              {[
                { name: "name", label: "FULL NAME", type: "text", placeholder: "Your full name" },
                { name: "email", label: "EMAIL", type: "email", placeholder: "your@email.com" },
                { name: "phone", label: "PHONE", type: "tel", placeholder: "+91 XXXXX XXXXX" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="font-heading text-[10px] tracking-[0.4em] text-foreground/60 mb-3 block">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name as keyof typeof form]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className="w-full bg-transparent border-b border-border/30 px-0 py-4 text-foreground text-sm placeholder:text-muted-foreground/30 focus:outline-none focus:border-primary/50 transition-colors duration-500"
                  />
                </div>
              ))}
              <div>
                <label className="font-heading text-[10px] tracking-[0.4em] text-foreground/60 mb-3 block">MESSAGE</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your inquiry…"
                  rows={4}
                  className="w-full bg-transparent border-b border-border/30 px-0 py-4 text-foreground text-sm placeholder:text-muted-foreground/30 focus:outline-none focus:border-primary/50 transition-colors duration-500 resize-none"
                />
              </div>
              <div className="pt-4">
                <button type="button" className="luxury-btn w-full">SEND MESSAGE</button>
              </div>
            </form>
          </AnimatedSection>

          {/* Contact info */}
          <div className="grid sm:grid-cols-3 gap-6 mt-16">
            {[
              { icon: "📍", title: "LOCATION", detail: "Hosanagara, Karnataka" },
              { icon: "📧", title: "EMAIL", detail: "hello@sogaduventures.com" },
              { icon: "📞", title: "PHONE", detail: "+91 XXXXX XXXXX" },
            ].map((c, i) => (
              <AnimatedSection key={c.title} delay={i * 0.1}>
                <div className="glass-card-luxury rounded-lg p-8 text-center group hover:border-primary/25 transition-all duration-500">
                  <span className="text-2xl mb-4 block group-hover:scale-110 transition-transform duration-300">{c.icon}</span>
                  <p className="font-heading text-[10px] tracking-[0.3em] text-foreground/60 mb-2">{c.title}</p>
                  <p className="text-muted-foreground/70 text-xs">{c.detail}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
