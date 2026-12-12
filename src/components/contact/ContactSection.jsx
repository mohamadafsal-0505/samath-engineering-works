import React, { useState } from 'react';
import { Phone, MapPin, MessageCircle, Mail, Clock, Send, CheckCircle2, Facebook, Instagram } from 'lucide-react';
import { DISPLAY_PHONE, WHATSAPP_NUMBER, BUSINESS_NAME, BUSINESS_LOCATION, openWhatsApp, getWhatsAppLink } from '../../utils/whatsapp';
import { useStore } from '../../context/StoreContext';

export default function ContactSection() {
  const { submitEnquiry } = useStore();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: 'General Enquiry',
    message: '',
  });

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please enter your name and phone number.');
      return;
    }

    setLoading(true);
    setSubmitError('');

    try {
      await submitEnquiry({
        customer_name: formData.name,
        phone: formData.phone,
        enquiry_type: 'general',
        message: `[${formData.subject}] ${formData.message}`,
      });

      const waMsg = `Hello ${BUSINESS_NAME},
My Name: ${formData.name}
Phone: ${formData.phone}
Subject: ${formData.subject}
Message: ${formData.message || 'I would like to enquire about your repair services and products.'}`;

      setSent(true);
      setTimeout(() => {
        openWhatsApp(getWhatsAppLink(waMsg));
      }, 300);
    } catch (err) {
      console.error('Could not save the customer enquiry:', err);
      setSubmitError('We could not save your enquiry. Please contact us directly by phone or WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 bg-white border-b border-[#E8C97A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-[#1A1A1A] font-serif inline-block relative pb-2">
            Get In Touch With Us
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-0.5 bg-gradient-to-r from-transparent via-[#E8C97A] to-transparent" />
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#5A5A5A] font-serif italic">
            Visit our workshop, call us directly, or drop a quick WhatsApp message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Business Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Card 1: Phone & WhatsApp */}
            <div className="bg-[#FFF8E7] border border-[#E8C97A] rounded-2xl p-5 shadow-lg space-y-3">
              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-gold-gradient text-black flex items-center justify-center shrink-0 shadow-gold-glow-sm">
                  <Phone className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5A5A5A]">
                    Phone &amp; WhatsApp
                  </h4>
                  <a
                    href={`tel:${DISPLAY_PHONE}`}
                    className="text-lg font-extrabold text-[#1A1A1A] hover:text-[#E8C97A] transition-colors block mt-0.5"
                  >
                    +91 {DISPLAY_PHONE}
                  </a>
                  <p className="text-xs text-[#5A5A5A] mt-1">
                    Available for service calls, spare parts, and repair bookings.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E8C97A]">
                <button
                  onClick={() => openWhatsApp(getWhatsAppLink('Hello SAMATH ENGINEERING WORKS, I would like to get in touch.'))}
                  className="w-full flex items-center justify-center space-x-2 py-2 rounded-lg bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Start WhatsApp Conversation</span>
                </button>
              </div>
            </div>

            {/* Card 2: Workshop Address */}
            <div className="bg-[#FFF8E7] border border-[#E8C97A] rounded-2xl p-5 shadow-lg space-y-3">
              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#E8C97A] border border-[#E8C97A] text-black flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5A5A5A]">
                    Workshop &amp; Service Center
                  </h4>
                  <p className="text-sm font-bold text-[#1A1A1A] mt-0.5"><a href="https://maps.app.goo.gl/431dZuzW1LLNnAJk8" target="_blank" rel="noopener noreferrer" className="hover:text-[#E8C97A]">Kailashanadhar koil - South side - Ariyalur-621 704</a>
                  </p>
                  <p className="text-xs text-[#1A1A1A] font-mono mt-0.5">
                    PIN Code: 621 704
                  </p>
                  <p className="text-xs text-[#5A5A5A] mt-1">CLICK FOR SHOP LOCATION</p>
                </div>
              </div>
            </div>

            {/* Card 3: Business Hours */}
            <div className="bg-[#FFF8E7] border border-[#E8C97A] rounded-2xl p-5 shadow-lg flex items-start space-x-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E8C97A] text-black flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-black" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5A5A5A]">
                  Business Working Hours
                </h4>
                <p className="text-xs text-[#1A1A1A] mt-1 font-medium">
                  Monday – Saturday: 9:00 AM – 8:30 PM
                </p>
                <p className="text-xs text-[#5A5A5A] mt-0.5">
                  Sunday: 9:30 AM – 2:00 PM (Quick Sharpening Service)
                </p>
              </div>
            </div>

            {/* Card 4: Social Media */}
            <div className="bg-[#FFF8E7] border border-[#E8C97A] rounded-2xl p-5 shadow-lg">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5A5A5A] mb-3">
                Follow Us on Social Media
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="https://www.facebook.com/share/1JycfWwmk7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 rounded-lg border border-[#1877F2] bg-[#1877F2] px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2] focus-visible:ring-offset-2"
                  aria-label="Visit SAMATH on Facebook"
                >
                  <Facebook className="w-4 h-4" />
                  <span>Facebook</span>
                </a>
                <a
                  href="https://www.instagram.com/samathsaloncosmetics/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 rounded-lg border border-[#C13584] bg-gradient-to-r from-[#833AB4] via-[#C13584] to-[#E1306C] px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C13584] focus-visible:ring-offset-2"
                  aria-label="Visit SAMATH on Instagram"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Direct Contact Message Form */}
          <div className="lg:col-span-7 bg-[#FFF8E7] border border-[#E8C97A] rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="text-lg font-bold text-[#1A1A1A] mb-1">
              Send Us a Message
            </h3>
            <p className="text-xs text-[#5A5A5A] mb-6">
              Have a repair question or looking for a specific tool model? Fill in the details below.
            </p>

            {sent ? (
              <div className="py-8 text-center space-y-3 animate-in fade-in">
                <CheckCircle2 className="w-12 h-12 text-[#25D366] mx-auto" />
                <h4 className="text-base font-bold text-white">Message Transferred to WhatsApp</h4>
                <p className="text-xs text-zinc-300 max-w-sm mx-auto">
                  Your enquiry has been dispatched. Our technician is ready to answer your questions.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 text-xs text-[#E8C97A] underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {submitError && (
                  <p role="alert" className="rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200">
                    {submitError}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#5A5A5A] mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Babu"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-[#E8C97A] focus:border-[#E8C97A] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] placeholder-[#5A5A5A] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#5A5A5A] mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9047615098"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-[#E8C97A] focus:border-[#E8C97A] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] placeholder-[#5A5A5A] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#5A5A5A] mb-1">Service or Topic of Interest</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white border border-[#E8C97A] focus:border-[#E8C97A] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] outline-none cursor-pointer"
                  >
                    <option value="Scissor Sharpening Enquiry">Scissor Sharpening Service</option>
                    <option value="Mixer Grinder Repair Enquiry">Mixer &amp; Grinder Repair</option>
                    <option value="Gas Stove Repair Enquiry">Gas Stove Repair</option>
                    <option value="Product Availability &amp; Pricing">Product Availability &amp; Pricing</option>
                    <option value="General Question">General Question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#5A5A5A] mb-1">Your Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us what you need sharpened, repaired, or purchased..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-[#E8C97A] focus:border-[#E8C97A] rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] placeholder-[#5A5A5A] outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-gold-gradient hover:bg-gold-gradient-hover text-black font-bold text-xs tracking-wide shadow-gold-glow-sm transition-all"
                >
                  <Send className="w-4 h-4 stroke-[2.5]" />
                  <span>Send Message via WhatsApp</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
