"use client";

import { useState } from "react";
import { Sparkles, Mail, Send, CheckCircle, Building2, Newspaper, Handshake } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Business Inquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* PAGE HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 backdrop-blur-md mb-2">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold">
            Get In Touch
          </span>
        </div>
        <h1 className="font-cinzel text-4xl sm:text-5xl font-bold text-white">
          Contact Lunivar Studios
        </h1>
        <p className="text-silver-warm text-base sm:text-lg leading-relaxed">
          Connect with our studio team for business inquiries, press opportunities, and strategic creative collaborations.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full" />
      </div>

      {/* DIRECT EMAIL CHANNELS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <a
          href="mailto:business@lunivarstudios.com"
          className="glass-panel p-8 rounded-2xl border border-gold/20 glass-panel-hover group space-y-4"
        >
          <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-cinzel text-xl font-bold text-white group-hover:text-gold transition-colors">
              Business & Slate
            </h3>
            <p className="text-silver-muted text-xs mt-1 leading-relaxed">
              Corporate inquiries, distribution, and studio slate expansion.
            </p>
          </div>
          <div className="pt-2 text-sm font-semibold text-gold truncate">
            business@lunivarstudios.com
          </div>
        </a>

        <a
          href="mailto:media@lunivarstudios.com"
          className="glass-panel p-8 rounded-2xl border border-gold/20 glass-panel-hover group space-y-4"
        >
          <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
            <Newspaper className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-cinzel text-xl font-bold text-white group-hover:text-gold transition-colors">
              Press & Media
            </h3>
            <p className="text-silver-muted text-xs mt-1 leading-relaxed">
              Journalist inquiries, interviews, press kits, and announcements.
            </p>
          </div>
          <div className="pt-2 text-sm font-semibold text-gold truncate">
            media@lunivarstudios.com
          </div>
        </a>

        <a
          href="mailto:collaborate@lunivarstudios.com"
          className="glass-panel p-8 rounded-2xl border border-gold/20 glass-panel-hover group space-y-4"
        >
          <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
            <Handshake className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-cinzel text-xl font-bold text-white group-hover:text-gold transition-colors">
              Creative Collaboration
            </h3>
            <p className="text-silver-muted text-xs mt-1 leading-relaxed">
              Creative partnerships, artist inquiries, and tech co-developments.
            </p>
          </div>
          <div className="pt-2 text-sm font-semibold text-gold truncate">
            collaborate@lunivarstudios.com
          </div>
        </a>
      </div>

      {/* CONTACT FORM SECTION */}
      <div className="max-w-3xl mx-auto">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-gold/30 shadow-gold-glow relative overflow-hidden">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-white">
                Send Direct Message
              </h2>
              <p className="text-silver-muted text-sm">
                Fill out the form below and our studio management team will respond.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-gold/15 border border-gold/40 text-center space-y-4 animate-fadeIn">
                <CheckCircle className="w-12 h-12 text-gold mx-auto" />
                <h3 className="font-cinzel text-2xl font-bold text-white">
                  Message Sent Successfully
                </h3>
                <p className="text-silver-warm text-sm max-w-md mx-auto">
                  Thank you for reaching out to Lunivar Studios. A member of our team will review your inquiry shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", subject: "Business Inquiry", message: "" });
                  }}
                  className="px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-obsidian bg-gold-gradient rounded-lg shadow-gold-glow hover:scale-105 transition-transform mt-4"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-semibold tracking-wider text-gold block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name..."
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-gold/20 text-white placeholder-silver-muted focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase font-semibold tracking-wider text-gold block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Your email address..."
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-gold/20 text-white placeholder-silver-muted focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase font-semibold tracking-wider text-gold block">
                    Inquiry Channel
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-gold/20 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold text-sm"
                  >
                    <option value="Business Inquiry" className="bg-obsidian">Business & Slate Inquiry</option>
                    <option value="Press & Media" className="bg-obsidian">Press & Media Inquiry</option>
                    <option value="Creative Collaboration" className="bg-obsidian">Creative Collaboration</option>
                    <option value="General Support" className="bg-obsidian">General Studio Question</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase font-semibold tracking-wider text-gold block">
                    Message Details *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Provide details about your inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-gold/20 text-white placeholder-silver-muted focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center space-x-2 py-4 px-8 text-xs font-semibold uppercase tracking-widest text-obsidian bg-gold-gradient rounded-xl shadow-gold-glow hover:scale-[1.02] active:scale-95 transition-all duration-300 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "Transmitting..." : "Submit Inquiry"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
