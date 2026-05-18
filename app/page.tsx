'use client';

// DESIGN DECISIONS:
// Layout Energy: bold
// Depth Treatment: layered
// Divider Style: D-QUOTE
// Typography Personality: editorial

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Camera, 
  Home, 
  User, 
  Briefcase, 
  Award, 
  Heart, 
  Mail, 
  Instagram, 
  MapPin, 
  Phone, 
  ArrowRight, 
  CheckCheck, 
  Loader2, 
  ImageOff,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';

const brief = {
  brand: {
    name: "Studio2",
    tagline: "Capturing Moments. Defining Legacies.",
    description: "A premier Lagos-based luxury creative agency specializing in high-end photography, cinematic storytelling, and professional studio rentals for elite brands and individuals.",
    industry: "services",
    region: "nigeria"
  },
  colors: {
    primary: "#000000",
    secondary: "#F8F8F8",
    accent: "#9B1B30"
  },
  heroImage: {
    url: "https://images.unsplash.com/photo-1765372860684-69f0e2524694?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  }
};

const IMAGES = {
  products: [
    "https://images.unsplash.com/photo-1739526169655-0378b9aae5ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1590650153855-d9e808231d41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1745193308101-faf4ddc81ad3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1631997281430-976c8b341de7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  ],
  gallery: [
    "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1617463874381-85b513b3e991?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1647427854253-b92bb40c9330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1664817550969-5e76adc4a3fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1615458509633-f15b61bdacb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1603425013520-e0b30e6e37dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  ]
};

const useScrollReveal = (threshold = 0.1) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: any) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-neutral-900 to-black ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={24} className="text-white/10" />
      </div>
    );
  }
  return (
    <Image 
      src={src} 
      alt={alt} 
      fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} 
      priority={priority}
      onError={() => setError(true)} 
    />
  );
}

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 md:px-12 py-4 ${
        scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="relative group">
            <span className="font-heading text-2xl md:text-3xl font-black tracking-tighter text-white">
              S2<span className="text-accent">.</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-10">
            {['Services', 'Portfolio', 'Packages', 'About'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-[13px] font-medium tracking-[0.2em] uppercase text-white/60 hover:text-accent transition-colors">
                {link}
              </a>
            ))}
            <a href="#contact" className="bg-accent text-white px-7 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-accent/20">
              Book Session
            </a>
          </div>

          <button onClick={() => setMobileOpen(true)} className="md:hidden text-white">
            <Menu size={28} />
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 z-[200] bg-black transition-transform duration-700 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-8">
          <div className="flex justify-between items-center mb-16">
            <span className="font-heading text-3xl font-black">STUDIO2</span>
            <button onClick={() => setMobileOpen(false)} className="text-white"><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-8">
            {['Services', 'Portfolio', 'Packages', 'About'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileOpen(false)} className="text-4xl font-heading font-black border-b border-white/10 pb-4">
                {link}
              </a>
            ))}
          </div>
          <div className="mt-auto">
            <a href="#contact" onClick={() => setMobileOpen(false)} className="block w-full bg-accent text-white py-5 text-center font-bold text-lg rounded-2xl">
              Book Now
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default function Page() {
  const heroReveal = useScrollReveal();
  const featuresReveal = useScrollReveal();
  const galleryReveal = useScrollReveal();
  const productsReveal = useScrollReveal();
  const aboutReveal = useScrollReveal();
  const testimonialReveal = useScrollReveal();
  const contactReveal = useScrollReveal();

  return (
    <main className="bg-black">
      <Nav />

      {/* HERO SECTION - HR-A Pattern */}
      <section id="home" className="min-h-screen relative flex items-center justify-center bg-black px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[32rem] h-[32rem] bg-accent/10 rounded-full blur-[120px] pointer-events-none animate-float" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-accent/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 max-w-6xl max-h-[80vh] rounded-[4rem] overflow-hidden -rotate-1">
          <SafeImage src={brief.heroImage.url} alt="Studio2" fill className="object-cover" priority />
        </div>

        <div className={`relative z-10 text-center max-w-5xl transition-all duration-1000 ${heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} ref={heroReveal.ref}>
          <h1 className="font-heading text-6xl md:text-[7.5rem] font-black text-white leading-[0.9] tracking-tighter uppercase italic">
            Visionary <br /> Storytelling<span className="text-accent">.</span>
          </h1>
          <p className="text-white/60 mt-10 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
            {brief.brand.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mt-12">
            <a href="#contact" className="bg-accent text-white px-12 py-5 font-bold text-base
              hover:brightness-110 hover:scale-105 transition-all duration-300 rounded-full shadow-2xl shadow-accent/40 uppercase tracking-widest">
              Book Your Session
            </a>
            <a href="#portfolio" className="border border-white/20 text-white px-12 py-5 font-medium text-base
              hover:bg-white/10 transition-all duration-300 rounded-full backdrop-blur-sm uppercase tracking-widest">
              Explore Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION - F-ICON-GRID */}
      <section id="services" ref={featuresReveal.ref} className="py-32 px-6 bg-[#080808] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-end mb-24">
            <div>
              <p className="text-accent font-mono text-sm tracking-[0.4em] uppercase mb-4">Our Expertise</p>
              <h2 className="font-heading text-5xl md:text-7xl font-black text-white leading-tight uppercase">Mastery in <br /> Every Frame</h2>
            </div>
            <p className="text-white/40 text-lg max-w-md pb-2">Crafting visual narratives for Nigeria's most discerning brands and individuals. High-standard delivery, Lagos heart.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: <Camera size={32} />, title: "Cinematography", desc: "High-definition storytelling that brings every frame to life with cinematic precision." },
              { icon: <Home size={32} />, title: "Studio Rental", desc: "Fully equipped creative space designed for professional photographers and content creators." },
              { icon: <User size={32} />, title: "Portraiture", desc: "Masterful lighting and composition to capture the authentic essence of every subject." },
              { icon: <Briefcase size={32} />, title: "Corporate", desc: "Strategic visual assets tailored to elevate your professional brand authority." }
            ].map((f, i) => (
              <div key={i} 
                style={{ transitionDelay: `${i * 150}ms` }}
                className={`p-10 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-accent/30 transition-all duration-500 group ${
                  featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}>
                <div className="mb-8 text-accent group-hover:scale-110 transition-transform duration-500">{f.icon}</div>
                <h3 className="font-heading font-black text-white text-2xl uppercase tracking-tight">{f.title}</h3>
                <div className="w-10 h-[2px] bg-accent/40 my-4 group-hover:w-20 transition-all duration-500" />
                <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY - Masonry with Blur Cascade */}
      <section id="portfolio" ref={galleryReveal.ref} className="py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-8">
            <h2 className="font-heading text-5xl md:text-7xl font-black text-white uppercase italic">The Portfolio</h2>
            <p className="text-white/30 font-mono text-sm tracking-widest uppercase">Select Works / 2024-2025</p>
          </div>
          
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {IMAGES.gallery.map((src, i) => (
              <div key={i} 
                style={{ transitionDelay: `${i * 100}ms` }}
                className={`break-inside-avoid group relative rounded-[2rem] overflow-hidden transition-all duration-1000 ${
                  galleryReveal.isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-12 blur-sm'
                }`}>
                <SafeImage src={src} alt={`Gallery ${i + 1}`} className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-[1.01] group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end p-8">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black">
                    <ChevronRight size={24} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D-QUOTE Divider */}
      <div className="py-24 px-8 text-center bg-accent/5 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(155,27,48,0.1),transparent_70%)]" />
        <p className="relative font-heading text-3xl md:text-6xl font-black text-white max-w-5xl mx-auto leading-tight italic uppercase">
          &ldquo;Capturing Moments<span className="text-accent">.</span> Defining Legacies<span className="text-accent">.</span>&rdquo;
        </p>
        <p className="relative text-white/30 mt-8 text-xs tracking-[1em] uppercase font-bold">{brief.brand.name} Studio</p>
      </div>

      {/* PRODUCTS SECTION - Service Packages P-STAGGER */}
      <section id="packages" ref={productsReveal.ref} className="py-32 px-6 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32">
            <h2 className="font-heading text-5xl md:text-8xl font-black text-white uppercase tracking-tighter">Service Packages</h2>
            <div className="h-1 w-24 bg-accent mx-auto mt-6" />
          </div>

          <div className="space-y-40">
            {[
              { name: "Elite Wedding Cinematography", desc: "Full-day cinematic coverage with multi-cam setups and luxury heirloom albums.", price: "₦1,250,000", img: IMAGES.products[0] },
              { name: "High-Fashion Editorial Session", desc: "High-concept photography including creative direction, styling, and advanced retouching.", price: "₦450,000", img: IMAGES.products[3] },
              { name: "Corporate Brand Identity", desc: "Professional headshots and lifestyle content for executive teams and corporate websites.", price: "₦350,000", img: IMAGES.products[1] },
              { name: "Full-Day Studio Rental", desc: "Premium 10-hour access to our climate-controlled cyclorama wall and lighting suite.", price: "₦180,000", img: IMAGES.products[2] }
            ].map((p, i) => (
              <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16 md:gap-28 transition-all duration-1000 ${
                productsReveal.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}>
                <div className="w-full md:w-1/2 relative">
                  <div className="aspect-[4/5] relative rounded-[3rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] z-10 border border-white/5">
                    <SafeImage src={p.img} alt={p.name} fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                  </div>
                  <div className={`absolute -bottom-10 ${i % 2 === 0 ? '-right-10' : '-left-10'} w-full h-full bg-accent/10 rounded-[3rem] -z-10 blur-3xl opacity-50`} />
                </div>
                <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'text-left' : 'md:text-right'}`}>
                  <span className="font-mono text-accent text-sm font-bold tracking-[0.5em] uppercase mb-6 block">0{i + 1} — Package</span>
                  <h3 className="font-heading text-4xl md:text-6xl font-black text-white leading-none uppercase italic mb-8">{p.name}</h3>
                  <p className="text-white/50 text-xl leading-relaxed mb-10 font-light">{p.desc}</p>
                  <div className="flex flex-col gap-8">
                    <span className="text-4xl md:text-5xl font-black text-white tracking-tighter">{p.price}</span>
                    <a href="#contact" className="bg-white text-black px-12 py-5 rounded-full font-black uppercase tracking-widest w-fit inline-block hover:bg-accent hover:text-white transition-all">
                      Select Package
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION - Counter Rise */}
      <section id="about" ref={aboutReveal.ref} className="py-32 px-6 bg-[#080808] relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden border border-white/10 p-4">
                <SafeImage src="https://images.unsplash.com/photo-1615458509633-f15b61bdacb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" alt="Studio2 Interior" fill className="object-cover rounded-[2.5rem] opacity-60" />
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent rounded-full flex items-center justify-center rotate-12 shadow-2xl">
                <span className="text-white font-heading text-4xl font-black">EST. 12Y</span>
              </div>
            </div>
            <div>
              <p className="text-accent font-mono text-sm tracking-[0.4em] uppercase mb-6">The Standard</p>
              <h2 className="font-heading text-5xl md:text-7xl font-black text-white leading-[1.1] uppercase mb-8 italic">Crafting Legacy <br /> in Lagos</h2>
              <p className="text-white/60 text-xl leading-relaxed mb-12 font-light italic">
                "Top-tier craft, Lagos standard. Studio2 is more than a photography space—it is a creative sanctuary where technical mastery meets artistic vision."
              </p>
              <div className="grid grid-cols-2 gap-10">
                {[
                  { number: "500+", label: "Weddings" },
                  { number: "12+", label: "Experience" }
                ].map((s, i) => (
                  <div key={i} 
                    style={{ transitionDelay: `${i * 200}ms` }}
                    className={`transition-all duration-1000 ${aboutReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <p className="text-5xl font-black text-white font-heading">{s.number}</p>
                    <p className="text-accent text-xs font-mono tracking-widest uppercase mt-2">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - T-SLIDER */}
      <section className="py-32 bg-black overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <h2 className="font-heading text-5xl md:text-6xl font-black text-white uppercase italic text-center">Reflections</h2>
        </div>
        <div className="w-full flex overflow-hidden">
          <div className="flex gap-8 animate-slide-left py-10">
            {[1, 2].map((group) => (
              <React.Fragment key={group}>
                {[
                  { name: "Chidi Okoro", role: "Corporate Client", text: "The level of professionalism and the cinematic quality of our wedding video was beyond expectations. Studio2 is unmatched." },
                  { name: "Adesua Bello", role: "Fashion Designer", text: "The studio rental space is world-class. Perfect lighting, great AC, and a truly inspiring environment for my fashion shoot." },
                  { name: "Tunde Williams", role: "CEO, Tech Firm", text: "Studio2 handled our corporate branding with such finesse. They understood our brand voice perfectly." }
                ].map((t, i) => (
                  <div key={i} className="w-[450px] shrink-0 bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-10 flex flex-col justify-between hover:border-accent/40 transition-colors">
                    <p className="text-white/70 text-xl leading-relaxed italic mb-10">&ldquo;{t.text}&rdquo;</p>
                    <div className="flex items-center gap-5 border-t border-white/10 pt-8">
                      <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center font-heading font-black text-xl">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-white text-lg tracking-tight uppercase">{t.name}</p>
                        <p className="text-accent text-xs font-mono tracking-widest uppercase">{t.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION - C4 Pattern with Clip Reveal Signature */}
      <section id="contact" ref={contactReveal.ref} className="py-32 px-6 bg-accent relative overflow-hidden">
        <div className={`absolute inset-0 bg-black z-0 clip-film ${contactReveal.isVisible ? 'clip-film-active' : ''}`} />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <h2 className="font-heading text-[12vw] md:text-[8vw] font-black text-white leading-none mb-12 uppercase italic">
              Begin <br /> Your <br /> Project<span className="text-white/20">.</span>
            </h2>
            <div className="space-y-8 border-l-2 border-white/20 pl-10 py-4">
              <div className="flex items-center gap-4 text-white hover:translate-x-2 transition-transform cursor-pointer">
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                  <Instagram size={20} />
                </div>
                <span className="text-xl font-medium">@just_studio2</span>
              </div>
              <div className="flex items-center gap-4 text-white hover:translate-x-2 transition-transform cursor-pointer">
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <span className="text-xl font-medium">Lagos, Nigeria</span>
              </div>
            </div>
          </div>

          <div className="w-full">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <h2 className="font-heading text-4xl font-black mb-4">STUDIO2<span className="text-accent">.</span></h2>
            <p className="text-white/40 max-w-xs font-light">Capturing moments that become legacies. The premier luxury creative agency in West Africa.</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-300">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-300">
              <Mail size={20} />
            </a>
          </div>
          <p className="text-white/20 text-sm font-mono tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Studio2 Creative. All Rights Reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', package: 'Elite Wedding', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  if (sent) {
    return (
      <div className="bg-white/10 backdrop-blur-3xl p-12 rounded-[3rem] border border-white/20 text-center animate-scaleIn">
        <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mx-auto mb-8 shadow-2xl">
          <CheckCheck size={40} className="text-accent" />
        </div>
        <h3 className="font-heading text-4xl font-black text-white mb-4 uppercase italic">Vision Received</h3>
        <p className="text-white/60 text-lg">Our creative director will be in touch shortly to discuss your legacy project.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-black/40 backdrop-blur-2xl p-10 md:p-14 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-accent/30 transition-colors" />
      <div className="relative z-10 space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <input
            type="text" placeholder="FULL NAME"
            value={form.name} onChange={e => setForm({...form, name: e.target.value})}
            required className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/30 text-sm outline-none focus:border-accent focus:bg-white/10 transition-all uppercase tracking-widest font-bold"
          />
          <input
            type="email" placeholder="EMAIL ADDRESS"
            value={form.email} onChange={e => setForm({...form, email: e.target.value})}
            required className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/30 text-sm outline-none focus:border-accent focus:bg-white/10 transition-all uppercase tracking-widest font-bold"
          />
        </div>
        <select 
          value={form.package} onChange={e => setForm({...form, package: e.target.value})}
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white/50 text-sm outline-none focus:border-accent focus:bg-white/10 transition-all uppercase tracking-widest font-bold appearance-none"
        >
          <option value="Elite Wedding">Elite Wedding Cinematography</option>
          <option value="High-Fashion">High-Fashion Editorial</option>
          <option value="Corporate">Corporate Branding</option>
          <option value="Studio Rental">Studio Rental</option>
        </select>
        <textarea
          rows={4} placeholder="SHARE YOUR VISION"
          value={form.message} onChange={e => setForm({...form, message: e.target.value})}
          required className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/30 text-sm outline-none focus:border-accent focus:bg-white/10 transition-all resize-none uppercase tracking-widest font-bold"
        />
        <button type="submit" disabled={loading}
          className="w-full bg-white text-black py-6 rounded-2xl font-black text-lg uppercase tracking-[0.2em] hover:bg-accent hover:text-white transition-all duration-500 disabled:opacity-50 flex justify-center items-center gap-4">
          {loading ? <Loader2 className="animate-spin" /> : <>Finalize Booking <ArrowRight size={20} /></>}
        </button>
      </div>
    </form>
  );
}