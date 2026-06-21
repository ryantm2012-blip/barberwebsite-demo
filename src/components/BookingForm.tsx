import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Phone, Mail, FileText, ChevronDown, CheckCircle2, Ticket, Printer, X } from 'lucide-react';
import { SERVICES } from '../data';
import { BookingDetails } from '../types';

interface BookingFormProps {
  selectedService: string;
  onClearSelectedService: () => void;
}

export default function BookingForm({ selectedService, onClearSelectedService }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingDetails>({
    fullName: '',
    phone: '',
    email: '',
    serviceId: '',
    date: '',
    time: '',
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [successReceipt, setSuccessReceipt] = useState<any | null>(null);

  // Sync selected service when passed down from Services section
  useEffect(() => {
    if (selectedService) {
      const match = SERVICES.find((s) => s.name.toLowerCase() === selectedService.toLowerCase());
      if (match) {
        setFormData((prev) => ({ ...prev, serviceId: match.id }));
      }
    }
  }, [selectedService]);

  // Set minimum date to today (prevent past bookings)
  const getTodayString = () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    const yyyy = today.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.email || !formData.serviceId || !formData.date || !formData.time) {
      return;
    }

    setLoading(true);

    // Simulate reliable APIs
    setTimeout(() => {
      const selectedServiceObj = SERVICES.find((s) => s.id === formData.serviceId);
      const bookingRef = `UT-${Math.floor(100000 + Math.random() * 900000)}`;

      setSuccessReceipt({
        reference: bookingRef,
        guestName: formData.fullName,
        guestPhone: formData.phone,
        guestEmail: formData.email,
        serviceName: selectedServiceObj?.name || 'Grooming Treatment',
        price: selectedServiceObj?.price || 0,
        duration: selectedServiceObj?.duration || '30 min',
        date: formData.date,
        time: formData.time,
        notes: formData.notes,
        createdAt: new Date().toLocaleDateString('en-ZA', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      });

      setLoading(false);
      // Reset details
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        serviceId: '',
        date: '',
        time: '',
        notes: '',
      });
      onClearSelectedService();
    }, 1500);
  };

  const handlePrint = (e: React.MouseEvent) => {
    e.preventDefault();
    window.print();
  };

  const openTimes = [
    '08:00', '08:45', '09:30', '10:15', '11:00', '11:45',
    '12:30', '13:15', '14:00', '14:45', '15:30', '16:15',
    '17:00', '17:45'
  ];

  return (
    <section id="booking" className="relative py-24 sm:py-32 bg-[#0c0c0c] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-[400px] bg-gold-950/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title details */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold-500">
            <span className="w-8 h-[1px] bg-gold-400" />
            Digital Concierge
            <span className="w-8 h-[1px] bg-gold-400" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Reserve Your Station<span className="text-gold-500">.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-400 font-light mt-3">
            Secure Cape Town’s preeminent barbershop experts instantly. Complete the form to establish your appointment reservation ticket.
          </p>
        </div>

        {/* Dynamic Booking Submission Board */}
        <div className="bg-neutral-950 border border-neutral-900 shadow-2xl relative">
          
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400" />

          <div className="p-6 sm:p-12">
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                
                {/* Full Name */}
                <div className="relative group">
                  <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                    Full Name <span className="text-gold-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <User className="absolute left-4 h-4 w-4 text-gray-500 group-focus-within:text-gold-500 transition-colors" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Michael de Wet"
                      className="w-full bg-[#0d0d0d] border border-neutral-850 hover:border-neutral-850 focus:border-gold-500 text-sm py-3.5 pl-12 pr-4 text-white placeholder-gray-500 font-sans tracking-wide rounded-none focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="relative group">
                  <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                    Phone Number <span className="text-gold-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Phone className="absolute left-4 h-4 w-4 text-gray-500 group-focus-within:text-gold-500 transition-colors" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +27 71 234 5678"
                      className="w-full bg-[#0d0d0d] border border-neutral-850 hover:border-neutral-800 focus:border-gold-500 text-sm py-3.5 pl-12 pr-4 text-white placeholder-gray-500 font-sans tracking-wide rounded-none focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="relative group">
                  <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                    Email Address <span className="text-gold-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="absolute left-4 h-4 w-4 text-gray-500 group-focus-within:text-gold-500 transition-colors" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. michael@work.co.za"
                      className="w-full bg-[#0d0d0d] border border-neutral-850 hover:border-neutral-800 focus:border-gold-500 text-sm py-3.5 pl-12 pr-4 text-white placeholder-gray-500 font-sans tracking-wide rounded-none focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Service Dropdown Selector */}
                <div className="relative group">
                  <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                    Service Selection <span className="text-gold-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <ChevronDown className="absolute right-4 h-4 w-4 text-gray-500 pointer-events-none group-focus-within:text-gold-500 transition-colors" />
                    <select
                      name="serviceId"
                      required
                      value={formData.serviceId}
                      onChange={handleInputChange}
                      className="w-full bg-[#0d0d0d] border border-neutral-850 hover:border-neutral-800 focus:border-gold-500 text-sm py-3.5 pl-4 pr-10 text-white placeholder-gray-500 font-sans tracking-wide rounded-none focus:outline-none transition-all appearance-none"
                    >
                      <option value="" disabled className="text-gray-600">Select Grooming Treatment</option>
                      <optgroup label="Haircuts & Styles" className="bg-[#0b0b0b]">
                        {SERVICES.filter(s => s.category === 'hair').map((s) => (
                          <option key={s.id} value={s.id} className="bg-[#0b0b0b] py-2">{s.name} (R{s.price})</option>
                        ))}
                      </optgroup>
                      <optgroup label="Beards & Shaves" className="bg-[#0b0b0b]">
                        {SERVICES.filter(s => s.category === 'beard').map((s) => (
                          <option key={s.id} value={s.id} className="bg-[#0b0b0b] py-2">{s.name} (R{s.price})</option>
                        ))}
                      </optgroup>
                      <optgroup label="VIP Package Combos" className="bg-[#0b0b0b]">
                        {SERVICES.filter(s => s.category === 'package').map((s) => (
                          <option key={s.id} value={s.id} className="bg-[#0b0b0b] py-2">{s.name} (R{s.price})</option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </div>

                {/* Preferred Date */}
                <div className="relative group">
                  <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                    Preferred Date <span className="text-gold-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Calendar className="absolute left-4 h-4 w-4 text-gray-500 pointer-events-none group-focus-within:text-gold-500 transition-colors" />
                    <input
                      type="date"
                      name="date"
                      required
                      min={getTodayString()}
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-[#0d0d0d] border border-neutral-850 hover:border-neutral-800 focus:border-gold-500 text-sm py-3.5 pl-12 pr-4 text-white placeholder-gray-500 font-sans tracking-wide rounded-none focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Preferred Time */}
                <div className="relative group">
                  <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                    Preferred Time <span className="text-gold-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Clock className="absolute left-4 h-4 w-4 text-gray-500 pointer-events-none group-focus-within:text-gold-500 transition-colors" />
                    <ChevronDown className="absolute right-4 h-4 w-4 text-gray-500 pointer-events-none group-focus-within:text-gold-500 transition-colors" />
                    <select
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full bg-[#0d0d0d] border border-neutral-850 hover:border-neutral-800 focus:border-gold-500 text-sm py-3.5 pl-12 pr-10 text-white placeholder-gray-400 font-sans tracking-wide rounded-none focus:outline-none transition-all appearance-none"
                    >
                      <option value="" disabled>Select Starting Time</option>
                      {openTimes.map((t) => (
                        <option key={t} value={t} className="bg-[#0b0b0b]">{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>

              {/* Additional Notes */}
              <div className="relative group">
                <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                  Additional Notes / Preferences (Optional)
                </label>
                <div className="relative flex">
                  <FileText className="absolute left-4 top-4 h-4 w-4 text-gray-500 group-focus-within:text-gold-500 transition-colors" />
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="e.g. Please specify if you prefer extra scissor work, skin fade sensitivities, hard parts, scalp cooling, etc."
                    className="w-full bg-[#0d0d0d] border border-neutral-850 hover:border-neutral-800 focus:border-gold-500 text-sm py-3.5 pl-12 pr-4 text-white placeholder-gray-600 font-sans tracking-wide rounded-none focus:outline-none transition-all resize-none"
                  />
                </div>
              </div>

              {/* Submit Action Button */}
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4.5 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-black text-xs sm:text-sm font-bold uppercase tracking-[0.2em] hover:brightness-110 active:scale-99 transition-all cursor-pointer shadow-[0_10px_30px_rgba(212,175,55,0.2)] disabled:brightness-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <>
                      <div className="h-4.5 w-4.5 border-2 border-black border-t-transparent animate-spin rounded-full" />
                      SECURELY ENGAGING SCHEDULER...
                    </>
                  ) : (
                    'Book Appointment Now'
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>

      {/* Luxury Receipt Success Dialog Modal */}
      <AnimatePresence>
        {successReceipt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[120] flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.4 }}
              className="relative max-w-md w-full bg-neutral-900 border border-neutral-800 text-white rounded-none p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.9)] print:p-0 print:border-none print:shadow-none"
            >
              {/* Close Button top corner */}
              <button
                onClick={() => setSuccessReceipt(null)}
                className="absolute top-4 right-4 p-1.5 text-gray-500 hover:text-white hover:bg-neutral-800 rounded-full transition-colors cursor-pointer print:hidden"
                title="Dismiss receipt"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center">
                <div className="inline-flex items-center justify-center p-3 rounded-full bg-gold-500/10 text-gold-500 border border-gold-500/25 mb-4">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Reservation Secured
                </h3>
                <p className="font-sans text-xs text-gray-400 mt-1 uppercase tracking-widest font-mono">
                  Welcome to the Club
                </p>
              </div>

              {/* Luxury Vintage Coupon / Receipt Frame */}
              <div className="mt-8 border-t-2 border-dashed border-neutral-800 pt-6 relative" id="reservation-receipt-element">
                
                {/* Vintage Left/Right Circle notches representing ticket style */}
                <div className="absolute -left-10 top-0 w-8 h-8 rounded-full bg-neutral-900 -translate-y-1/2 border-r border-[#0c0c0c]" />
                <div className="absolute -right-10 top-0 w-8 h-8 rounded-full bg-neutral-900 -translate-y-1/2 border-l border-[#0c0c0c]" />

                <div className="bg-[#0b0b0b] border border-neutral-850 p-6 space-y-4 relative">
                  
                  {/* Watermark branding header */}
                  <div className="pb-4 border-b border-neutral-900 text-center">
                    <span className="font-serif text-lg font-black tracking-widest text-white">URBAN<span className="text-gold-500">TRIM</span></span>
                    <p className="text-[9px] font-mono tracking-widest text-gray-500 uppercase mt-0.5">123 Long St, Cape Town</p>
                  </div>

                  <div className="space-y-2.5">
                    
                    {/* Ticket Reference */}
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-gray-500 uppercase tracking-widest">TICKET REF:</span>
                      <strong className="text-gold-500 font-bold flex items-center gap-1.5 uppercase">
                        <Ticket className="h-3.5 w-3.5 text-gold-500" />
                        {successReceipt.reference}
                      </strong>
                    </div>

                    {/* Patron Name */}
                    <div className="flex justify-between items-baseline text-xs">
                      <span className="text-gray-500 font-mono uppercase tracking-widest">PATRON:</span>
                      <span className="text-gray-200 font-sans font-medium">{successReceipt.guestName}</span>
                    </div>

                    {/* Service reserved */}
                    <div className="flex justify-between items-baseline text-xs">
                      <span className="text-gray-500 font-mono uppercase tracking-widest">TREATMENT:</span>
                      <span className="text-gold-300 font-serif font-bold text-sm text-right leading-tight max-w-[180px]">{successReceipt.serviceName}</span>
                    </div>

                    {/* Duration specs */}
                    <div className="flex justify-between items-baseline text-xs">
                      <span className="text-gray-500 font-mono uppercase tracking-widest">DURATION:</span>
                      <span className="text-gray-300 font-sans font-light">{successReceipt.duration}</span>
                    </div>

                    {/* Date chosen */}
                    <div className="flex justify-between items-baseline text-xs">
                      <span className="text-gray-500 font-mono uppercase tracking-widest">DATE:</span>
                      <span className="text-gray-200 font-sans font-medium">
                        {new Date(successReceipt.date).toLocaleDateString('en-ZA', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>

                    {/* Slot chosen */}
                    <div className="flex justify-between items-baseline text-xs">
                      <span className="text-gray-500 font-mono uppercase tracking-widest">START TIME:</span>
                      <span className="text-gray-200 font-sans font-semibold">{successReceipt.time}</span>
                    </div>

                    {/* Total cost */}
                    <div className="pt-4 border-t border-neutral-900 flex justify-between items-baseline">
                      <span className="text-gray-450 font-mono text-xs uppercase tracking-widest">ESTIMATED DEBIT:</span>
                      <span className="font-serif text-xl font-extrabold text-gold-500">R{successReceipt.price}</span>
                    </div>

                  </div>

                  {/* Micro Notes if available */}
                  {successReceipt.notes && (
                    <div className="border-t border-neutral-900 pt-3 text-[11px] text-gray-500 italic font-light leading-snug">
                      Note: "{successReceipt.notes}"
                    </div>
                  )}

                  {/* Bottom Barcode styling illustration */}
                  <div className="border-t border-neutral-900 pt-4 flex flex-col items-center gap-1.5 opacity-60">
                    <div className="flex gap-[2px] h-6 items-stretch">
                      {[1,3,1,2,4,1,2,1,3,2,1,2,1,4,1,3,1,2,3,1,2,4,1,3,2,1,3,1,2].map((w,i) => (
                        <div key={i} className="bg-white" style={{ width: `${w}px` }} />
                      ))}
                    </div>
                    <span className="text-[7px] font-mono tracking-widest text-gray-500 uppercase">SYS SECURED TRANSACTION</span>
                  </div>

                </div>

              </div>

              {/* Modal controls row */}
              <div className="mt-8 grid grid-cols-2 gap-4 print:hidden">
                <button
                  onClick={handlePrint}
                  className="py-3 border border-neutral-800 bg-neutral-950 text-gray-300 hover:border-gold-500 hover:text-gold-500 text-[10px] font-semibold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Printer className="h-4 w-4" />
                  Print Receipt
                </button>
                <button
                  onClick={() => setSuccessReceipt(null)}
                  className="py-3 bg-gradient-to-r from-gold-600 to-gold-400 text-black text-[10px] font-bold uppercase tracking-widest flex items-center justify-center cursor-pointer hover:brightness-110 active:scale-97 transition-all"
                >
                  Done
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
