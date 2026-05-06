import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, CreditCard, Wallet, CheckCircle } from 'lucide-react';
import { useCart, formatPrice } from '../CartContext';

export const CartSidebar = () => {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal, setIsCheckoutOpen } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-brand-black/40 backdrop-blur-sm z-50"
          />
          <motion.div 
            initial={{ x: '100%' }} 
            animate={{ x: 0 }} 
            exit={{ x: '100%' }} 
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-brand-light-gray bg-white">
              <h2 className="font-serif text-2xl text-brand-black flex items-center gap-2">
                <ShoppingBag /> Savatcha ({cart.reduce((a, c) => a + c.quantity, 0)})
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="text-brand-gray hover:text-brand-black p-2 bg-brand-light-gray rounded-full">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-brand-white">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-brand-gray">
                  <div className="w-24 h-24 bg-brand-light-gray rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag size={48} className="opacity-50" />
                  </div>
                  <p className="text-lg font-medium text-brand-black mb-2">Savatchangiz bo'sh</p>
                  <p className="text-center mb-6 max-w-[250px]">Katalogni kiring va o'zingizga yoqqan mebellarni qo'shing</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="bg-brand-black hover:bg-brand-accent text-white px-8 py-3 rounded-full font-medium transition-colors"
                  >
                    Xaridni boshlash
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-brand-light-gray/50">
                      <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-brand-light-gray">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-medium text-brand-black line-clamp-1">{item.name}</h3>
                            <button onClick={() => removeFromCart(item.id)} className="text-brand-gray hover:text-red-500 transition-colors shrink-0 ml-2 p-1">
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <p className="text-xs text-brand-gray uppercase tracking-wider">{item.category}</p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-brand-light-gray rounded-lg overflow-hidden bg-brand-white">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1.5 hover:bg-brand-light-gray text-brand-gray hover:text-brand-black transition-colors">
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center text-sm font-medium select-none">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1.5 hover:bg-brand-light-gray text-brand-gray hover:text-brand-black transition-colors">
                              <Plus size={14} />
                            </button>
                          </div>
                          <p className="font-semibold text-brand-black text-sm">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-brand-light-gray bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-brand-gray font-medium">Jami to'lov:</span>
                  <span className="font-serif text-2xl text-brand-black">{formatPrice(cartTotal)}</span>
                </div>
                <button 
                  onClick={() => {
                    setIsCartOpen(false);
                    setTimeout(() => setIsCheckoutOpen(true), 150);
                  }}
                  className="w-full bg-brand-accent hover:bg-brand-accent-hover text-white py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 group"
                >
                  Rasmiylashtirishga o'tish
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export const CheckoutModal = () => {
  const { isCheckoutOpen, setIsCheckoutOpen, cart, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Info, 2: Payment, 3: Success
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'wallet'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    phone: '',
    address: ''
  });

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setTimeout(() => setStep(1), 300);
  };

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    try {
      await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          cart,
          total: cartTotal
        })
      });
    } catch(err) {
      console.error(err);
    }
    
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
      clearCart();
    }, 1500); // simulate payment processing
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            onClick={step === 3 ? handleClose : undefined}
            className="fixed inset-0 bg-brand-black/60 backdrop-blur-sm z-[60] flex flex-col items-center justify-start sm:justify-center overflow-y-auto py-10 px-4"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {step !== 3 && (
                <div className="absolute top-0 left-0 w-full h-1 bg-brand-light-gray">
                  <div className="h-full bg-brand-accent transition-all duration-500" style={{ width: step === 1 ? '50%' : '100%' }}></div>
                </div>
              )}
              
              {step !== 3 && !isProcessing && (
                <button 
                  onClick={handleClose} 
                  className="absolute top-6 right-6 text-brand-gray hover:text-brand-black z-10 w-8 h-8 flex items-center justify-center bg-brand-light-gray rounded-full"
                >
                  <X size={18} />
                </button>
              )}

              {step === 1 && (
                <div className="p-8 md:p-12">
                  <div className="mb-8">
                    <h2 className="font-serif text-3xl text-brand-black mb-2">Buyurtma ma'lumotlari</h2>
                    <p className="text-brand-gray">Yetkazib berish va aloqa ma'lumotlarini kiriting.</p>
                  </div>

                  <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm text-brand-gray mb-2">Ism</label>
                          <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} type="text" className="w-full border border-brand-light-gray bg-brand-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent focus:bg-white transition-colors" placeholder="Azizbek" />
                        </div>
                        <div>
                          <label className="block text-sm text-brand-gray mb-2">Familiya</label>
                          <input required value={formData.surname} onChange={e => setFormData({...formData, surname: e.target.value})} type="text" className="w-full border border-brand-light-gray bg-brand-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent focus:bg-white transition-colors" placeholder="Tursunov" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm text-brand-gray mb-2">Telefon raqam</label>
                        <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} type="tel" className="w-full border border-brand-light-gray bg-brand-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent focus:bg-white transition-colors" placeholder="+998 90 000 00 00" />
                      </div>
                      <div>
                        <label className="block text-sm text-brand-gray mb-2">Yetkazib berish manzili</label>
                        <textarea required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} rows={3} className="w-full border border-brand-light-gray bg-brand-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent focus:bg-white transition-colors resize-none" placeholder="Toshkent shahar, Yunusobod tumani..."></textarea>
                      </div>
                      
                      <div className="pt-8 mt-2 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="w-full md:w-auto text-center md:text-left">
                          <p className="text-sm text-brand-gray">To'lanadigan summa</p>
                          <p className="font-serif text-2xl text-brand-black font-medium">{formatPrice(cartTotal)}</p>
                        </div>
                        <button type="submit" className="w-full md:w-auto bg-brand-accent hover:bg-brand-accent-hover text-white px-8 py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                          To'lovga o'tish
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              )}

              {step === 2 && (
                <div className="p-8 md:p-12 relative">
                  {isProcessing && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
                      <div className="w-12 h-12 border-4 border-brand-light-gray border-t-brand-accent rounded-full animate-spin mb-4"></div>
                      <p className="font-medium text-brand-gray text-lg">To'lov amalga oshirilmoqda...</p>
                    </div>
                  )}
                  
                  <div className="mb-8 pr-8">
                    <button onClick={() => setStep(1)} className="text-brand-gray hover:text-brand-accent text-sm font-medium mb-6 flex items-center gap-1 transition-colors">
                      &larr; Ortga qaytish
                    </button>
                    <h2 className="font-serif text-3xl text-brand-black mb-2">Xavfsiz to'lov</h2>
                    <p className="text-brand-gray">Qulay to'lov turini tanlang va to'lovni amalga oshiring.</p>
                  </div>

                  <form onSubmit={handleComplete}>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div 
                        onClick={() => setPaymentMethod('card')}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-center justify-center gap-3 ${paymentMethod === 'card' ? 'border-brand-accent bg-brand-white shadow-sm' : 'border-brand-light-gray bg-white hover:border-brand-gray/30'}`}
                      >
                        <CreditCard size={28} className={paymentMethod === 'card' ? 'text-brand-accent' : 'text-brand-gray'} />
                        <span className={`font-medium ${paymentMethod === 'card' ? 'text-brand-black' : 'text-brand-gray'}`}>Plastik karta</span>
                      </div>
                      <div 
                        onClick={() => setPaymentMethod('wallet')}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-center justify-center gap-3 ${paymentMethod === 'wallet' ? 'border-brand-accent bg-brand-white shadow-sm' : 'border-brand-light-gray bg-white hover:border-brand-gray/30'}`}
                      >
                        <Wallet size={28} className={paymentMethod === 'wallet' ? 'text-brand-accent' : 'text-brand-gray'} />
                        <span className={`font-medium ${paymentMethod === 'wallet' ? 'text-brand-black' : 'text-brand-gray'}`}>Elektron hamyon</span>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {paymentMethod === 'card' ? (
                        <AnimatePresence mode="wait">
                          <motion.div key="card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                            <div>
                              <label className="block text-sm text-brand-gray mb-2">Karta raqami</label>
                              <div className="relative">
                                <input required type="text" maxLength={19} className="w-full border border-brand-light-gray bg-brand-white rounded-xl px-4 py-3 pl-12 focus:outline-none focus:border-brand-accent focus:bg-white transition-colors tracking-widest font-mono" placeholder="0000 0000 0000 0000" />
                                <CreditCard size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray/50" />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                              <div>
                                <label className="block text-sm text-brand-gray mb-2">Amal qilish muddati</label>
                                <input required type="text" maxLength={5} className="w-full border border-brand-light-gray bg-brand-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent focus:bg-white transition-colors tracking-widest font-mono" placeholder="MM/YY" />
                              </div>
                              <div>
                                <label className="block text-sm text-brand-gray mb-2">CVV</label>
                                <div className="relative">
                                  <input required type="password" maxLength={3} className="w-full border border-brand-light-gray bg-brand-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent focus:bg-white transition-colors tracking-widest font-mono" placeholder="***" />
                                </div>
                              </div>
                            </div>
                            <div>
                                <label className="block text-sm text-brand-gray mb-2">Karta egasining ismi</label>
                                <input required type="text" className="w-full border border-brand-light-gray bg-brand-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent focus:bg-white transition-colors uppercase font-medium" placeholder="AZIZBEK TURSUNOV" />
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      ) : (
                        <AnimatePresence mode="wait">
                          <motion.div key="wallet" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6 flex flex-col items-center py-4 bg-brand-white rounded-2xl p-6 border border-brand-light-gray">
                            <p className="text-center text-brand-gray mb-2">Ilovadan skanerlang yoki raqamni kiriting</p>
                            <div className="w-40 h-40 bg-white rounded-2xl flex items-center justify-center border-2 border-brand-light-gray shadow-sm mb-2 p-2">
                              <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=lusso_payment" alt="QR Code" className="opacity-80" />
                            </div>
                            <div className="w-full pt-4 mt-2 border-t border-brand-light-gray">
                              <label className="block text-sm text-brand-gray mb-2">Hamyon raqami / Telefon</label>
                              <input required type="text" className="w-full border border-brand-light-gray bg-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent transition-colors" placeholder="+998 90 000 00 00" />
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      )}

                      <div className="pt-8">
                        <button type="submit" disabled={isProcessing} className="w-full bg-brand-black hover:bg-brand-accent text-white px-8 py-4 rounded-xl font-medium transition-all shadow-lg shadow-brand-black/20 flex items-center justify-center gap-2 group">
                          {formatPrice(cartTotal)} To'lash 
                          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                        </button>
                        <p className="text-xs text-center text-brand-gray mt-4 flex items-center justify-center gap-1">
                           Ma'lumotlar xavfsiz shifrlangan ulanish orqali uzatiladi
                        </p>
                      </div>
                    </div>
                  </form>
                </div>
              )}

              {step === 3 && (
                <div className="p-12 flex flex-col items-center text-center">
                  <motion.div 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }} 
                    transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.1 }}
                    className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-6"
                  >
                    <CheckCircle size={48} strokeWidth={1.5} />
                  </motion.div>
                  <h2 className="font-serif text-3xl text-brand-black mb-4">To'lov muvaffaqiyatli!</h2>
                  <p className="text-brand-gray mb-8 max-w-md">
                    Xaridingiz uchun rahmat. Buyurtma tasdiqlandi va tayyorlanmoqda. Yetkazib berish tafsilotlari bo'yicha tez orada siz bilan bog'lanamiz.
                  </p>
                  <button 
                    onClick={handleClose} 
                    className="bg-brand-black hover:bg-brand-accent text-white px-10 py-4 rounded-xl font-medium transition-colors w-full sm:w-auto"
                  >
                    Asosiy sahifaga qaytish
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
