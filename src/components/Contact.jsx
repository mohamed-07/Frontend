import React, { useState, useCallback } from 'react';
import { SectionTitle } from './About';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact = ({ contact = {} }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Fix 4 & 5: useCallback + functional update to avoid stale closure
  const handleChange = useCallback((e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  }, []);

  const handleSendTelegram = (e) => {
    e.preventDefault();

    // ✅ Fix 2: trim whitespace from all fields
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim().slice(0, 1000); // max 1000 chars

    // ✅ Fix 1: no hardcoded phone — show error if missing
    if (!contact.phone) {
      alert('Contact phone is not configured.');
      return;
    }

    // ✅ Fix 7: disable button during submission
    setIsSubmitting(true);

    const text = `New Consultation Request From My Website:\nName: ${name}\nEmail: ${email}\nMessage: ${message}`;
    window.open(`https://t.me/${contact.phone}?text=${encodeURIComponent(text)}`, '_blank');

    setFormData({ name: '', email: '', message: '' });

    // ✅ Fix 3: show success feedback to user
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsSubmitting(false);
    }, 4000);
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

            {/* ✅ Fix (minor): extracted into array to avoid repeating JSX */}
            <div className="space-y-6">
              {[
                {
                  icon: <MapPin size={20} />,
                  label: 'Location',
                  content: <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{contact.address}</p>,
                },
                {
                  icon: <Mail size={20} />,
                  label: 'Email',
                  content: (
                    <a href={`mailto:${contact.email}`} className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm break-all">
                      {contact.email}
                    </a>
                  ),
                },
                {
                  icon: <Phone size={20} />,
                  label: 'Phone / Telegram',
                  content: <p className="text-slate-600 dark:text-slate-400 text-sm">{contact.phone}</p>,
                },
              ].map(({ icon, label, content }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center shrink-0">
                    {icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">{label}</h4>
                    {content}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-2/3 fade-in-up delay-200">
            <form onSubmit={handleSendTelegram} className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">

              {/* ✅ Fix 3: success message */}
              {submitted && (
                <div className="flex items-center gap-3 mb-6 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-lg text-green-700 dark:text-green-400 text-sm font-medium">
                  <CheckCircle size={18} />
                  Your request was sent successfully via Telegram!
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Name</label>
                  {/* ✅ Fix 6: added name attribute + placeholder */}
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white transition-shadow"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Email</label>
                  {/* ✅ Fix 6: added name attribute + placeholder */}
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white transition-shadow"
                  />
                </div>
              </div>

              <div className="space-y-2 mb-8">
                <label htmlFor="message" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Message</label>
                {/* ✅ Fix 6: added name attribute + placeholder */}
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  required
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white transition-shadow resize-none"
                />
              </div>

              {/* ✅ Fix 7: disabled state during submission */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Send size={18} />
                {isSubmitting ? 'Sending...' : 'Send Request via Telegram'}
              </button>

            </form>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;