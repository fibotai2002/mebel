import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Menu, 
  X, 
  ShoppingBag, 
  ArrowRight,
  Instagram,
  Send,
  ShoppingCart,
  Clock
} from 'lucide-react';
import { Product } from './types';
import { CartProvider, useCart, formatPrice } from './CartContext';
import { CartSidebar, CheckoutModal } from './components/Cart';

// --- MOCK DATA ---

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Milano Divan",
    category: "Mehmonxona",
    price: 4500000,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    name: "Royal Ovqatlanish Stoli",
    category: "Oshxona",
    price: 3200000,
    image: "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    name: "Luxe Yotoqxona To'plami",
    category: "Yotoqxona",
    price: 12000000,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    name: "Skandinaviya Kreslosi",
    category: "Mehmonxona",
    price: 1800000,
    image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=800",
  },
];

const BRANCHES = [
  {
    id: 1,
    name: "Yunusobod Filiali",
    address: "Toshkent sh., Yunusobod tumani, 19-daha, 42-uy",
    phone: "+998 90 123 45 67",
    workingHours: "Dush-Yak: 09:00 - 20:00",
  },
  {
    id: 2,
    name: "Chilonzor Filiali",
    address: "Toshkent sh., Chilonzor tumani, Muqimiy ko'chasi, 15-uy",
    phone: "+998 90 765 43 21",
    workingHours: "Dush-Yak: 09:00 - 21:00",
  },
  {
    id: 3,
    name: "Samarqand Filiali",
    address: "Samarqand sh., Mirzo Ulug'bek ko'chasi, 88-uy",
    phone: "+998 90 111 22 33",
    workingHours: "Dush-Yak: 10:00 - 19:00",
  },
];

// --- COMPONENTS ---

const FadeIn: React.FC<{ children: React.ReactNode, delay?: number }> = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { cart, setIsCartOpen } = useCart();
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Asosiy", href: "#home" },
    { name: "Biz haqimizda", href: "#about" },
    { name: "Mahsulotlar", href: "#products" },
    { name: "Filiallar", href: "#branches" },
    { name: "Kontakt", href: "#contact" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <a href="#home" className="font-serif text-2xl font-bold tracking-wider text-brand-black">
              LUSSO<span className="text-brand-accent">.</span>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-sm tracking-wide transition-colors hover:text-brand-accent ${isScrolled ? 'text-brand-gray' : 'text-white/80 hover:text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-brand-accent hover:bg-brand-accent-hover text-white px-6 py-2 rounded-full text-sm font-medium transition-colors"
            >
              Bog'lanish
            </a>
            <button 
              onClick={() => setIsCartOpen(true)}
              className={`relative p-2 rounded-full transition-colors ${isScrolled ? 'text-brand-black hover:bg-brand-light-gray' : 'text-brand-white hover:bg-white/10'}`}
            >
              <ShoppingCart size={24} />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-brand-accent rounded-full -mt-1 -mr-1">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className={`relative p-2 ${isScrolled ? 'text-brand-black' : 'text-brand-white'}`}
            >
              <ShoppingCart size={24} />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-brand-accent rounded-full -mt-1 -mr-1">
                  {cartItemCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className={`${isScrolled ? 'text-brand-black' : 'text-brand-white'}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-white border-t border-brand-light-gray overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="block text-brand-black hover:text-brand-accent font-medium"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsOpen(false)}
                className="inline-block bg-brand-accent text-white px-6 py-2 rounded-full text-sm font-medium"
              >
                Bog'lanish
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1618220179428-22790b46a0eb?auto=format&fit=crop&q=80&w=2000" 
          alt="Premium Furniture Design" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-black/40"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-brand-accent uppercase tracking-[0.3em] text-sm font-semibold mb-4 block"
        >
          Yangi Kolleksiya 2026
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 text-balance leading-tight"
        >
          Tarzingizga Mos Premium Mebellar
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/80 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto"
        >
          Elegance va qulaylikni birlashtirgan, yuqori sifatli materiallardan tayyorlangan mebellarimiz bilan uyingizni bezating.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="#products" 
            className="w-full sm:w-auto bg-brand-accent hover:bg-brand-accent-hover text-white px-8 py-4 rounded-full font-medium transition-all flex items-center justify-center gap-2 group"
          >
            Xarid qilish <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#about" 
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full font-medium transition-all"
          >
            Batafsil ma'lumot
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&q=80&w=800" 
                  alt="Craftsmanship" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-light-gray rounded-full -z-10 hidden md:block"></div>
              <div className="absolute top-1/2 -left-8 transform -translate-y-1/2 bg-white p-6 rounded-xl shadow-xl hidden md:block">
                <p className="font-serif text-4xl font-bold text-brand-accent">15+</p>
                <p className="text-sm font-medium text-brand-gray mt-1">Yillik tajriba</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div>
              <h2 className="text-sm text-brand-accent font-semibold tracking-widest uppercase mb-3">Biz Haqimizda</h2>
              <h3 className="font-serif text-4xl md:text-5xl text-brand-black mb-6 leading-tight">
                Sifat va Estetika <br/>Birlashmasi
              </h3>
              <p className="text-brand-gray text-lg font-light mb-6 leading-relaxed">
                "LUSSO" brendi o'zining yuqori sifatli va zamonaviy dizayndagi mebellari bilan ajralib turadi. Bizning maqsadimiz — uyingizda qulaylik va go'zallikni yaratish.
              </p>
              <p className="text-brand-gray font-light mb-10 leading-relaxed">
                Har bir mahsulotimiz malakali ustalarimiz tomonidan ehtiyotkorlik bilan, eng sifatli va ekologik toza materiallardan foydalanilgan holda ishlab chiqariladi. Sizning didingizga mos keladigan noyob yechimlarni taklif qilamiz.
              </p>
              
              <a href="#contact" className="inline-flex items-center gap-2 text-brand-black font-semibold hover:text-brand-accent transition-colors pb-1 border-b-2 border-brand-black hover:border-brand-accent">
                Biz bilan bog'lanish <ArrowRight size={18} />
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const Products = () => {
  const { addToCart } = useCart();

  return (
    <section id="products" className="py-24 bg-brand-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-sm text-brand-accent font-semibold tracking-widest uppercase mb-3">Kolleksiya</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-brand-black mb-6">
              Ommabop Mahsulotlar
            </h3>
            <p className="text-brand-gray font-light text-lg">
              Xaridorlarimiz tomonidan eng ko'p tanlangan va sevib foydalanilayotgan mebellar to'plami.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, index) => (
            <FadeIn key={product.id} delay={index * 0.1}>
              <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-brand-black">
                    {product.category}
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-serif text-xl font-medium text-brand-black mb-2 group-hover:text-brand-accent transition-colors">
                    {product.name}
                  </h4>
                  <p className="text-brand-gray font-medium mb-6">
                    {formatPrice(product.price)}
                  </p>
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full bg-brand-black hover:bg-brand-accent text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={18} />
                    Savatga qo'shish
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 text-brand-black font-semibold hover:text-brand-accent transition-colors pb-1 border-b-2 border-brand-black hover:border-brand-accent">
            Barcha mahsulotlarni ko'rish <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

const Branches = () => {
  return (
    <section id="branches" className="py-24 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm text-brand-accent font-semibold tracking-widest uppercase mb-3">Manzillar</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-brand-black mb-6">
              Filiallarimiz Manzili
            </h3>
            <p className="text-brand-gray font-light text-lg">
              Sizga eng yaqin bo'lgan ko'rgazma zalimizni toping va mebellarimizni yuzma-yuz ko'rib tanlang.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BRANCHES.map((branch, index) => (
            <FadeIn key={branch.id} delay={index * 0.1}>
              <div className="bg-brand-light-gray p-8 rounded-2xl h-full border border-transparent hover:border-brand-accent/20 transition-colors">
                <h4 className="font-serif text-2xl font-medium text-brand-black mb-6">{branch.name}</h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-brand-accent shrink-0 mt-1" size={20} />
                    <p className="text-brand-gray font-light">{branch.address}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="text-brand-accent shrink-0" size={20} />
                    <p className="text-brand-gray font-light">{branch.phone}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Clock className="text-brand-accent shrink-0" size={20} />
                    <p className="text-brand-gray font-light">{branch.workingHours}</p>
                  </div>
                </div>
                <button className="mt-8 text-sm font-semibold text-brand-accent hover:text-brand-black transition-colors uppercase tracking-wider">
                  Xaritada ko'rish
                </button>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      setIsSuccess(true);
      setFormData({ name: '', phone: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch(err) {
      console.error(err);
    }
    
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 bg-brand-black text-white relative overflow-hidden">
      {/* Decorative large text */}
      <div className="absolute -top-10 -left-10 text-[15rem] font-serif font-bold text-white/5 select-none pointer-events-none">
        LUSSO
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <FadeIn>
            <div>
              <h2 className="text-sm text-brand-accent font-semibold tracking-widest uppercase mb-3">Aloqa</h2>
              <h3 className="font-serif text-4xl md:text-5xl text-white mb-6">
                Biz Bilan Bog'lanish
              </h3>
              <p className="text-white/70 font-light text-lg mb-12 max-w-md">
                Savollaringiz bormi yoki maxsus buyurtma bermoqchimisiz? Bizning menejerlarimiz sizga yordam berishdan mamnun bo'lishadi.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-brand-accent">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1">Telefon raqam</p>
                    <p className="font-medium">+998 90 123 45 67</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-brand-accent">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1">Elektron manzil</p>
                    <p className="font-medium">info@lusso-mebel.uz</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <form className="bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-10 rounded-2xl" onSubmit={handleSubmit}>
              <h4 className="font-serif text-2xl mb-8">Xabar qoldirish</h4>
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-white/70 mb-2">Ismingiz</label>
                  <input 
                    required
                    type="text" 
                    id="name" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all"
                    placeholder="Azizbek"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm text-white/70 mb-2">Telefon raqamingiz</label>
                  <input 
                    required
                    type="tel" 
                    id="phone" 
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all"
                    placeholder="+998 90 000 00 00"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-white/70 mb-2">Xabaringiz</label>
                  <textarea 
                    required
                    id="message" 
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all resize-none"
                    placeholder="Savolingiz yoki taklifingizni yozing..."
                  ></textarea>
                </div>
                {isSuccess && (
                  <p className="text-green-400 text-sm">Xabaringiz yuborildi. Rahmat!</p>
                )}
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-accent hover:bg-brand-accent-hover disabled:opacity-50 text-white py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                >
                  {isSubmitting ? "Yuborilmoqda..." : "Yuborish"} <Send size={18} />
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-black text-white/60 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
           <a href="#home" className="font-serif text-2xl font-bold tracking-wider text-white inline-block mb-4">
              LUSSO<span className="text-brand-accent">.</span>
            </a>
          <p className="max-w-md font-light mb-6">
            LUSSO orqali uyingiz interyerini sifatli, zamonaviy va did bilan yasalgan premium mebellar yordamida to'ldiring.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-white transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-white transition-colors">
              <Send size={18} className="-ml-0.5 mt-0.5" />
            </a>
          </div>
        </div>
        
        <div>
          <h5 className="text-white font-medium mb-6">Tezkor havolalar</h5>
          <ul className="space-y-4">
            <li><a href="#home" className="hover:text-brand-accent transition-colors">Bosh sahifa</a></li>
            <li><a href="#about" className="hover:text-brand-accent transition-colors">Biz haqimizda</a></li>
            <li><a href="#products" className="hover:text-brand-accent transition-colors">Mahsulotlar</a></li>
            <li><a href="#branches" className="hover:text-brand-accent transition-colors">Manzillar</a></li>
          </ul>
        </div>
        
        <div>
           <h5 className="text-white font-medium mb-6">Xaridorlarga</h5>
          <ul className="space-y-4">
            <li><a href="#" className="hover:text-brand-accent transition-colors">Yetkazib berish</a></li>
            <li><a href="#" className="hover:text-brand-accent transition-colors">To'lov turlari</a></li>
            <li><a href="#" className="hover:text-brand-accent transition-colors">Kafolat</a></li>
            <li><a href="#" className="hover:text-brand-accent transition-colors">FAQ</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/10 text-sm flex flex-col md:flex-row justify-between items-center text-center md:text-left text-white/40">
        <p>&copy; {new Date().getFullYear()} LUSSO Mebel. Barcha huquqlar himoyalangan.</p>
        <p className="mt-2 md:mt-0">Premium Dizayn & Sifat</p>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <CartProvider>
      <div className="font-sans text-brand-black antialiased selection:bg-brand-accent selection:text-white min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Products />
          <Branches />
          <Contact />
        </main>
        <Footer />
        <CartSidebar />
        <CheckoutModal />
      </div>
    </CartProvider>
  );
}

