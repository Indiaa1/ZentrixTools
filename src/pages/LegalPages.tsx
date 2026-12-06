import React, { useState } from 'react';
import { Check, CheckCircle2, ChevronRight, Copy, Mail, Send } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { Link } from '../router/RouterContext';

function LegalShell({
  breadcrumb,
  title,
  subtitle,
  children,
}: {
  breadcrumb: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <header className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-indigo-600 via-blue-500 to-teal-500"
        />
        <div className="p-6 sm:p-8 space-y-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500"
          >
            <Link to="/" className="hover:text-indigo-700 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-slate-800 font-semibold">{breadcrumb}</span>
          </nav>
          <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-[#0F172A]">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{subtitle}</p>
          <p className="text-xs text-slate-500">
            Last updated: {SITE_CONFIG.lastUpdatedIso} · {SITE_CONFIG.canonicalOrigin}
          </p>
        </div>
      </header>
      <div className="bg-white border border-slate-200/90 rounded-2xl shadow-xs p-6 sm:p-8 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
        {children}
      </div>
    </article>
  );
}

export function AboutPage() {
  return (
    <LegalShell
      breadcrumb="About"
      title="About ZentrixTools"
      subtitle="Our mission is to deliver fast, transparent, clutter-free online calculators that anyone worldwide can trust and verify."
    >
      <section className="space-y-2.5">
        <h2 className="text-xl font-display font-bold text-[#0F172A]">Why We Built ZentrixTools</h2>
        <p>
          Everyday financial, academic, health, and mathematical decisions often depend on quick
          calculations—from checking whether India’s Old or New Tax Regime saves more, estimating a
          California take-home paycheck, verifying UPSC NDA age eligibility, or balancing a Chipotle
          meal against daily TDEE calorie targets. Too many calculator sites bury simple formulas
          under slow scripts, vague estimates, or opaque black-box outputs.
        </p>
        <p>
          ZentrixTools was engineered from the ground up for speed, clarity, and mathematical
          transparency. Every tool computes live in your browser, exposes its exact underlying
          equation, provides two step-by-step worked examples, and handles edge cases like leap
          years, uneven month lengths, zero division, and vertical slopes cleanly.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-display font-bold text-[#0F172A]">How Calculators Are Verified</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Deterministic Math Engines:</strong> Core formulas—including quarterly RD
            compounding, annual NSC compounding, Mifflin-St Jeor TDEE, multi-formula 1RM strength
            averages, and exact calendar borrowing—are implemented in modular, inspectable TypeScript
            functions.
          </li>
          <li>
            <strong>Maintainable Configuration Datasets:</strong> Real-world parameters such as
            income tax slabs (AY 2024-25 through AY 2026-27), US Federal &amp; California withholding
            brackets, UPSC NDA exam cycles, and restaurant nutrition profiles live in dedicated
            configuration files so baselines stay auditable and easy to update as laws or menus
            change.
          </li>
          <li>
            <strong>Global &amp; Regional Fluency:</strong> Seamless support for both Indian (₹,
            lakhs, EPF, NSC, RD, VIT FFCS, UPSC NDA) and US/global ($, California payroll, APY CDs,
            Metric/Imperial) workflows in plain English.
          </li>
        </ul>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-display font-bold text-[#0F172A]">Have a Suggestion?</h2>
        <p>
          We continuously expand our calculator suite based on real user needs. If you spot a tax
          slab update, menu nutrition change, or want to request a new Phase-2 tool, reach out on
          our{' '}
          <Link to="/contact/" className="text-indigo-700 font-semibold hover:underline">
            Contact page
          </Link>{' '}
          or email us directly at{' '}
          <a
            href={`mailto:${SITE_CONFIG.supportEmail}`}
            className="font-mono text-indigo-700 font-semibold hover:underline"
          >
            {SITE_CONFIG.supportEmail}
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Calculator Feedback / Formula Question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.supportEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = SITE_CONFIG.supportEmail;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 1800);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || message.trim().length < 10) {
      setError('Please enter your name, a valid email address, and a message of at least 10 characters.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <LegalShell
      breadcrumb="Contact"
      title="Contact ZentrixTools"
      subtitle="Report a formula correction, suggest a new calculator, or request an updated tax, exam, or nutrition dataset."
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-4">
          <h2 className="text-lg font-display font-bold text-[#0F172A]">Direct Support</h2>
          <p className="text-sm text-slate-600">
            We review every formula inquiry, bug report, and tool suggestion. Typical response time
            is 1–2 business days.
          </p>
          <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-50 via-blue-50/70 to-white border border-indigo-200 space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-bold text-indigo-950">
              <span className="w-8 h-8 rounded-lg inline-flex items-center justify-center bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-xs">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </span>
              Official Support Email
            </div>
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="text-sm sm:text-base font-mono font-bold text-indigo-700 hover:underline block break-all"
            >
              {SITE_CONFIG.supportEmail}
            </a>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg hover:from-indigo-700 hover:to-blue-700 transition-all whitespace-nowrap shrink-0"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                Send Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-white border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-slate-600 pt-1">
              Include the calculator URL and sample inputs if reporting a calculation question.
            </p>
          </div>
        </div>

        <div className="md:col-span-7">
          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
              <div className="flex items-center gap-2 text-emerald-900 font-display font-bold text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                Message Prepared
              </div>
              <p className="text-sm text-emerald-900">
                Thank you, <strong>{name}</strong>. Your inquiry regarding <em>{topic}</em> is ready.
                Click below to open your email client and send it directly to{' '}
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                  className="underline font-semibold"
                >
                  {SITE_CONFIG.supportEmail}
                </a>
                .
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Open in Mail App
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-emerald-900 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div role="alert" className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="c-name" className="block text-sm font-medium text-slate-700">
                    Your Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="c-email" className="block text-sm font-medium text-slate-700">
                    Email Address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="c-topic" className="block text-sm font-medium text-slate-700">
                  Topic
                </label>
                <select
                  id="c-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                >
                  <option>Calculator Feedback / Formula Question</option>
                  <option>Request a New Calculator</option>
                  <option>Tax Slab / Nutrition Baseline Update</option>
                  <option>Privacy or Legal Inquiry</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="c-msg" className="block text-sm font-medium text-slate-700">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details, tool URL, or suggested values..."
                  className="w-full p-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg shadow-xs hover:from-indigo-700 hover:to-blue-700 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Submit Message
              </button>
            </form>
          )}
        </div>
      </div>
    </LegalShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell
      breadcrumb="Privacy Policy"
      title="Privacy Policy"
      subtitle="ZentrixTools processes calculator inputs locally in your browser and never sells your personal or financial figures."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">1. Local Browser-Side Calculations</h2>
        <p>
          All numbers you type into ZentrixTools calculators—including salaries, tax deductions,
          dates of birth, body measurements, meal orders, and academic grades—are computed directly
          inside your web browser. We do not transmit, log, or store your calculator inputs on our
          servers, and we never sell or rent user input data to data brokers or third parties.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">2. Information We May Collect</h2>
        <p>
          Like most web platforms hosted on global edge infrastructure (Cloudflare Workers), basic
          aggregated server access logs (such as anonymized IP request routing, requested URL path,
          HTTP status code, and browser user-agent) may be processed strictly to protect against
          abuse, prevent DDoS attacks, and ensure reliable page delivery. If you voluntarily email
          us or submit feedback, we use your contact details solely to reply to your request.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">3. Analytics, Cookies &amp; Advertising</h2>
        <p>
          We may use privacy-respecting web analytics or standard advertising partners in the future
          to keep ZentrixTools free for everyone. Any cookies used for site preferences or
          aggregated traffic measurement are documented in our{' '}
          <Link to="/cookie-policy/" className="text-[#1D4ED8] hover:underline">
            Cookie Policy
          </Link>
          .
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">4. Your Rights &amp; Contact</h2>
        <p>
          Depending on your jurisdiction (including GDPR in the EU/UK and CCPA/CPRA in California),
          you have the right to request information about, correction of, or deletion of any
          personal contact correspondence you have sent us. Email{' '}
          <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-[#1D4ED8] hover:underline">
            {SITE_CONFIG.supportEmail}
          </a>{' '}
          for privacy inquiries.
        </p>
      </section>
    </LegalShell>
  );
}

export function TermsOfServicePage() {
  return (
    <LegalShell
      breadcrumb="Terms of Service"
      title="Terms of Service"
      subtitle="Terms governing your access to and use of ZentrixTools online calculators and documentation."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">1. Acceptance &amp; Acceptable Use</h2>
        <p>
          By accessing {SITE_CONFIG.canonicalOrigin}, you agree to use ZentrixTools solely for
          lawful personal, educational, or internal business estimation purposes. You agree not to
          attempt to disrupt service availability, scrape the site at abusive request volumes, or
          misrepresent ZentrixTools outputs as certified professional advice.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">2. Intellectual Property</h2>
        <p>
          The ZentrixTools name, custom geometric logo, original UI code, written explanations, and
          worked examples are protected by applicable copyright and intellectual property laws. You
          may freely link to any ZentrixTools page or copy your own calculated results for personal
          or workplace use.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">3. No Warranty &amp; Limitation of Liability</h2>
        <p>
          All calculators and reference data are provided on an “as is” and “as available” basis
          without warranties of any kind, express or implied. While we strive for mathematical
          precision, ZentrixTools and its operators shall not be liable for any direct, indirect,
          incidental, or financial damages arising from reliance on estimates produced by this site.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">4. Updates to Terms</h2>
        <p>
          We may update these terms periodically to reflect new calculator features or legal
          requirements. Continued use of ZentrixTools after changes are posted constitutes acceptance
          of the revised terms.
        </p>
      </section>
    </LegalShell>
  );
}

export function CookiePolicyPage() {
  return (
    <LegalShell
      breadcrumb="Cookie Policy"
      title="Cookie Policy"
      subtitle="How essential, preference, and optional analytics or advertising cookies operate on ZentrixTools."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">1. Essential Cookies</h2>
        <p>
          Essential technical cookies or edge-routing tokens may be set by our hosting network
          (Cloudflare) to maintain security, mitigate automated bot traffic, and serve static pages
          reliably. These do not track you across unrelated websites.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">2. Preference Storage</h2>
        <p>
          We may store lightweight UI preferences (such as your preferred unit system or currency
          toggle) locally in your browser so calculators feel faster on repeat visits. None of your
          sensitive financial or personal figures are transmitted remotely.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">3. Analytics &amp; Advertising Cookies</h2>
        <p>
          To understand which calculators are most helpful and sustain free access to ZentrixTools,
          we may use aggregated analytics tools or third-party ad networks that use cookies subject
          to applicable consent rules. You can block, restrict, or delete cookies at any time in
          your browser settings without losing core calculator functionality.
        </p>
      </section>
    </LegalShell>
  );
}

export function DisclaimerPage() {
  return (
    <LegalShell
      breadcrumb="Disclaimer"
      title="Disclaimer & Non-Affiliation Notice"
      subtitle="Important informational notices covering financial, tax, payroll, exam eligibility, fitness, and restaurant nutrition calculators."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">1. Financial, Tax &amp; Paycheck Tools</h2>
        <p>
          Results from our RD, CAGR, NSC, Bank CD, In-Hand Salary, Indian Income Tax, and California
          Paycheck calculators are mathematical estimates provided for general informational and
          planning purposes only. They do not constitute financial, investment, legal, payroll, or
          tax advice. Statutory tax slabs, surcharges, bank interest rates, and payroll deductions
          change periodically—always consult a qualified CPA, Chartered Accountant, or official
          government portal before filing taxes or making financial commitments.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">2. Government &amp; Exam Eligibility (UPSC NDA)</h2>
        <p>
          The Age Calculator for NDA models standard UPSC notification date-of-birth windows (16.5
          to 19.5 years at course commencement) for convenience only. ZentrixTools is not affiliated
          with the Union Public Service Commission (UPSC) or the Indian Armed Forces. Candidates
          must always verify exact eligibility rules, marital status criteria, and DOB cutoffs in
          the official UPSC gazette notification.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">3. Fitness, Health &amp; Restaurant Nutrition</h2>
        <p>
          TDEE, Bench Press 1RM, Chipotle Calorie, and Starbucks Calorie outputs are educational
          estimates and not medical or clinical dietary advice. Restaurant calories, macronutrients,
          sodium, and caffeine levels vary by portion scoop size, barista preparation, regional
          suppliers, and seasonal recipe changes.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-display font-bold text-[#0F172A]">4. Third-Party Trademark &amp; Brand Non-Affiliation</h2>
        <p>
          ZentrixTools is an independent software utility platform. We are <strong>not affiliated
          with, endorsed by, sponsored by, or officially connected to</strong> Chipotle Mexican
          Grill, Inc., Starbucks Corporation, Vellore Institute of Technology (VIT), India Post, or
          the Union Public Service Commission (UPSC). All third-party product names and trademarks
          remain the property of their respective owners and are used strictly for descriptive
          identification.
        </p>
      </section>
    </LegalShell>
  );
}
