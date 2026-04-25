import React, { useState } from 'react';
import { SectionTitle } from './About';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = ({ contact = {} }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleSendTelegram = (e) => {
    e.preventDefault();
    const text = `New Consultation Request From My Website:\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`;
    window.open(`https://t.me/${contact.phone || '+213675675699'}?text=${encodeURIComponent(text)}`, '_blank');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle label="Get in touch" title="Contact Me" />

        <div className="mt-12 flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-8 fade-in-up delay-100">
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Available for consulting and professional engineering services. Feel free to reach out to discuss your next project.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">Location</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">Email</h4>
                  <a href={`mailto:${contact.email}`} className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm break-all">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">Phone / Telegram</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">{contact.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-2/3 fade-in-up delay-200">
            <form onSubmit={handleSendTelegram} className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Name</label>
                  <input id="name" type="text" value={formData.name} onChange={handleChange} required
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white transition-shadow" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Email</label>
                  <input id="email" type="email" value={formData.email} onChange={handleChange} required
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white transition-shadow" />
                </div>
              </div>
              <div className="space-y-2 mb-8">
                <label htmlFor="message" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Message</label>
                <textarea id="message" rows="5" value={formData.message} onChange={handleChange} required
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white transition-shadow resize-none" />
              </div>
              <button type="submit" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Send size={18} />
                Send Request via Telegram
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
