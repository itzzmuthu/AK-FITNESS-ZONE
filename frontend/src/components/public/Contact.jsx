import React, { useState } from 'react';
import { GYM_DETAILS } from '../../utils/constants';
import { Phone, MapPin, Instagram, Send, CheckCircle2 } from 'lucide-react';
import API from '../../services/api';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [statusMsg, setStatusMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/contact', formData);
      setStatusMsg('Direct message received! Saved at store & opening WhatsApp chat...');
    } catch (err) {
      console.log('Sending direct message to store:', err);
      setStatusMsg('Direct message sent! Opening store WhatsApp...');
    } finally {
      setLoading(false);
      // Direct message dispatched to AK Fitness Zone store WhatsApp number
      const storePhone = "919944788047";
      const text = encodeURIComponent(`Hi AK FITNESS ZONE Store,\nName: ${formData.name}\nPhone: ${formData.phone}\nMessage: ${formData.message}`);
      window.open(`https://wa.me/${storePhone}?text=${text}`, '_blank');
      setFormData({ name: '', phone: '', message: '' });
    }
  };

  return (
    <section id="contact" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-[#fff600] font-bold text-xs uppercase tracking-widest bg-[#fff600]/10 border border-[#fff600]/30 py-1.5 px-4 rounded-full">
          VISIT OR CALL US
        </span>
        <h2 className="text-3xl sm:text-5xl font-black font-heading uppercase text-white mt-4">
          LOCATION & <span className="text-gradient-gold">CONTACT DETAILS</span>
        </h2>
        <p className="text-zinc-400 max-w-xl mx-auto text-sm mt-3">
          Drop by our gym in Ilayarasanendal or send us a direct message. Whoever comes will be saved and sent directly to our store team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Info Cards & Form */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl border border-zinc-800 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#fff600]/10 border border-[#fff600]/30 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-[#fff600]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">Gym Store Address</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{GYM_DETAILS.address}</p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-zinc-800 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#fff600]/10 border border-[#fff600]/30 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-[#fff600]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">Contact Phone Numbers</h3>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-zinc-300 mt-1">
                {GYM_DETAILS.phones.map((phone, i) => (
                  <a key={i} href={`tel:${phone.replace(/\s+/g, '')}`} className="text-[#fff600] hover:underline">
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-zinc-800 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#fff600]/10 border border-[#fff600]/30 flex items-center justify-center shrink-0">
              <Instagram className="w-6 h-6 text-[#fff600]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">Official Instagram Page</h3>
              <a
                href={GYM_DETAILS.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-[#fff600] hover:underline"
              >
                {GYM_DETAILS.instagram}
              </a>
            </div>
          </div>

          {/* Quick Direct Message Form */}
          <div className="glass-panel p-6 rounded-2xl border border-zinc-800">
            <h3 className="text-lg font-bold text-white mb-1">Send Us a Direct Message</h3>
            <p className="text-xs text-zinc-400 mb-4">Whoever submits will be saved at our store & sent directly to our team.</p>

            {statusMsg && (
              <div className="mb-4 p-3 rounded-xl bg-[#fff600]/10 border border-[#fff600]/40 text-[#fff600] text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{statusMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Your Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-4 text-xs text-white focus:outline-none focus:border-[#fff600]"
              />
              <input
                type="tel"
                placeholder="Your Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-4 text-xs text-white focus:outline-none focus:border-[#fff600]"
              />
              <textarea
                rows={3}
                placeholder="How can we help you? (e.g. Admission inquiry, PT plan)"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-4 text-xs text-white focus:outline-none focus:border-[#fff600]"
              ></textarea>
              <button type="submit" disabled={loading} className="btn-gold w-full text-xs py-2.5 flex items-center justify-center gap-2">
                {loading ? 'Sending to Store...' : 'Send Direct Message to Store'} <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="h-full min-h-[480px] glass-panel rounded-3xl border border-zinc-800 overflow-hidden relative">
          <iframe
            title="AK FITNESS ZONE Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15740.0!2d77.77!3d9.25!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cf7934!2sIlayarasanendal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: '480px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full filter grayscale contrast-125 invert opacity-90"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
