import { Shield } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Lunivar Studios",
  description: "Official Privacy Policy for Lunivar Studios and LunivarStudios.com.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* PAGE HEADER */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 backdrop-blur-md mb-2">
          <Shield className="w-3.5 h-3.5 text-gold" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold">
            Legal & Compliance
          </span>
        </div>
        <h1 className="font-cinzel text-4xl font-bold text-white">
          Privacy Policy
        </h1>
        <p className="text-silver-muted text-sm">
          Last Updated: August 2026
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full" />
      </div>

      {/* CONTENT */}
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-gold/20 space-y-8 text-silver-warm text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-cinzel text-xl font-bold text-white">
            1. Overview
          </h2>
          <p>
            Lunivar Studios (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclosure, and safeguard your information when you visit our website at <strong className="text-gold">LunivarStudios.com</strong>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-cinzel text-xl font-bold text-white">
            2. Information We Collect
          </h2>
          <p>
            We collect personal information that you voluntarily provide to us when you subscribe to our newsletter or contact us directly via email or our contact forms. This may include:
          </p>
          <ul className="list-disc list-inside space-y-1 text-silver-muted pl-4">
            <li>Name and Contact Email Address</li>
            <li>Inquiry Details and Business Communications</li>
            <li>Subscription Preferences</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-cinzel text-xl font-bold text-white">
            3. How We Use Your Information
          </h2>
          <p>
            We use collected information solely for legitimate studio operational purposes, including sending requested newsletters, responding to business or press inquiries, and improving our digital services. We do NOT sell or rent your personal data to third parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-cinzel text-xl font-bold text-white">
            4. Cookies & Analytics
          </h2>
          <p>
            We may use minimal session cookies and aggregated, privacy-focused analytics to optimize site performance, ensure security, and understand visitor usage patterns without identifying individual users.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-cinzel text-xl font-bold text-white">
            5. Intellectual Property & Rights
          </h2>
          <p>
            All content on LunivarStudios.com—including logos, original character concepts, trademarks, and artwork—is protected under international copyright law.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-cinzel text-xl font-bold text-white">
            6. Contact Us
          </h2>
          <p>
            If you have questions regarding this Privacy Policy, please contact us at <strong className="text-gold">business@lunivarstudios.com</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
