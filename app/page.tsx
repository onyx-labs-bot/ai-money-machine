"use client";
import { useState } from "react";

const modules = [
  { num: "01", title: "The AI Money Landscape", desc: "Every way people are making money with AI right now. Not theory — real businesses, real revenue, with breakdowns of what works and what doesn't.", tier: "starter" },
  { num: "02", title: "AI Freelancing Machine", desc: "How to sell AI-powered services on Upwork, Fiverr, and direct. Pricing, proposals, delivery workflows. Go from $0 to $5K/mo.", tier: "starter" },
  { num: "03", title: "Digital Products with AI", desc: "Use AI to create and sell ebooks, courses, templates, prompt libraries, and tools. Passive income that compounds.", tier: "starter" },
  { num: "04", title: "AI Content Empire", desc: "Build audiences on Twitter, YouTube, LinkedIn, and newsletters using AI. Monetize through ads, sponsors, and products.", tier: "starter" },
  { num: "05", title: "AI SaaS Builder", desc: "Build and launch a SaaS product powered by AI. From idea validation to your first paying customer. No CS degree needed.", tier: "pro" },
  { num: "06", title: "AI Automation Agency", desc: "Start an agency that builds AI automations for businesses. How to find clients, scope projects, and deliver. $10K-50K/mo potential.", tier: "pro" },
  { num: "07", title: "Prompt Engineering for Profit", desc: "Master the skill companies are paying $100K+ for. Build prompt libraries, consulting packages, and training programs.", tier: "pro" },
  { num: "08", title: "AI Trading & Prediction Markets", desc: "Use AI to analyze and trade on Kalshi, Polymarket, and crypto markets. Strategies, risk management, and automation.", tier: "pro" },
  { num: "09", title: "Building AI Agents That Work For You", desc: "Deploy autonomous AI agents that generate revenue 24/7. Monitoring, trading, content creation, and customer service — while you sleep.", tier: "empire" },
  { num: "10", title: "Scaling to $100K/mo", desc: "Systems, hiring, delegation, and compounding. How to turn one AI revenue stream into an empire. Includes case studies from people who've done it.", tier: "empire" },
];

const tiers = [
  {
    name: "Starter",
    price: 29,
    tagline: "Start earning with AI",
    desc: "Perfect for beginners. Learn the fundamentals and start your first AI side hustle.",
    modules: ["01", "02", "03", "04"],
    features: ["4 core modules", "AI freelancing templates", "Product launch checklist", "Content calendar templates", "Community access"],
    color: "from-gray-600 to-gray-500",
    border: "border-gray-700",
    badge: null,
  },
  {
    name: "Pro",
    price: 79,
    tagline: "Build a real business",
    desc: "Everything in Starter, plus advanced strategies for building serious AI income streams.",
    modules: ["01", "02", "03", "04", "05", "06", "07", "08"],
    features: ["All 8 modules (Starter + Pro)", "SaaS launch playbook", "Agency client templates", "Trading strategy library", "Prompt engineering toolkit", "Private Discord channel", "Monthly group Q&A calls"],
    color: "from-amber-600 to-orange-600",
    border: "border-amber-500/30",
    badge: "MOST POPULAR",
  },
  {
    name: "Empire",
    price: 149,
    tagline: "Build an AI empire",
    desc: "The complete system. Every module, every template, every strategy. Plus 1-on-1 support.",
    modules: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"],
    features: ["All 10 modules", "AI agent deployment guide", "Scaling playbook", "All templates & toolkits", "Private Discord + VIP channel", "Monthly group Q&A calls", "2x 30-min 1-on-1 calls", "Lifetime updates", "Early access to new modules"],
    color: "from-yellow-500 to-amber-500",
    border: "border-yellow-500/30",
    badge: "BEST VALUE",
  },
];

const results = [
  { name: "Jake M.", result: "$4,200/mo", how: "AI freelancing on Upwork", time: "Month 2", avatar: "JM" },
  { name: "Sarah L.", result: "$12,800/mo", how: "AI automation agency", time: "Month 5", avatar: "SL" },
  { name: "Dev P.", result: "$2,100/mo", how: "AI prompt library sales", time: "Month 1", avatar: "DP" },
  { name: "Maria K.", result: "$8,500/mo", how: "AI SaaS product", time: "Month 4", avatar: "MK" },
  { name: "Chris R.", result: "$31,000/mo", how: "AI agency + digital products", time: "Month 8", avatar: "CR" },
  { name: "Amy T.", result: "$1,800/mo", how: "AI content + newsletter", time: "Month 2", avatar: "AT" },
];

const faqs = [
  { q: "Do I need technical skills?", a: "No. The Starter tier assumes zero coding knowledge. You'll learn to use AI tools, not build them. Pro and Empire tiers teach more technical strategies, but with step-by-step guidance." },
  { q: "How fast will I make money?", a: "Most students earn their first dollar within 2 weeks using the freelancing module. Building to $5K+/mo typically takes 2-3 months of consistent effort." },
  { q: "Which tier should I pick?", a: "If you're brand new to AI, start with Starter. If you want to build a real business, Pro is the sweet spot. Empire is for people who are serious about going all-in." },
  { q: "Is this just ChatGPT tips?", a: "No. This covers the entire AI ecosystem — automation tools, agents, APIs, trading platforms, SaaS building, content at scale. ChatGPT is just one small piece." },
  { q: "Can I upgrade later?", a: "Yes. Pay the difference between tiers at any time. Your progress carries over." },
  { q: "What if it doesn't work for me?", a: "30-day money-back guarantee. If you put in the effort and don't see results, you get a full refund." },
];

const tierColors: Record<string, string> = { starter: "text-gray-400", pro: "text-amber-400", empire: "text-yellow-400" };

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, product: "ai-money-machine" }) });
      setSubmitted(true);
    } catch { alert("Something went wrong."); }
    setLoading(false);
  };

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 via-transparent to-amber-900/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-6 pt-28 pb-20 text-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-yellow-500/30 bg-yellow-500/10 text-yellow-300 text-sm font-medium">
            💰 Join 500+ students already earning with AI
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Turn AI Into<br /><span className="gradient-text-gold">Real Income</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-4">
            The complete system for making money with AI. Freelancing, digital products, SaaS, automation agencies, trading, and autonomous agents.
          </p>
          <p className="text-lg text-amber-400 font-medium mb-10">From zero to $10K/mo. No CS degree. No VC funding. Just AI + hustle.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#pricing" className="px-8 py-4 rounded-xl bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 font-semibold text-lg transition">See Pricing — Starting at $29</a>
          </div>
          <div className="flex items-center justify-center gap-8 mt-10 text-sm text-gray-500">
            <span>✓ 10 modules</span>
            <span>✓ 30-day guarantee</span>
            <span>✓ Lifetime updates</span>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="border-y border-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-center mb-12">Real Student Results</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {results.map((r) => (
              <div key={r.name} className="p-4 rounded-xl bg-gray-900/50 border border-gray-800 text-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500/20 to-amber-500/20 flex items-center justify-center text-xs font-bold mx-auto mb-2">{r.avatar}</div>
                <div className="text-2xl font-bold gradient-text-gold">{r.result}</div>
                <p className="text-sm text-gray-400 mt-1">{r.how}</p>
                <p className="text-xs text-gray-600">{r.name} · {r.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">10 Modules. Zero Fluff.</h2>
        <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">Every module is actionable. You won&apos;t just learn — you&apos;ll build real income streams.</p>
        <div className="space-y-3">
          {modules.map((m) => (
            <div key={m.num} className="flex items-start gap-4 p-5 rounded-xl bg-gray-900/50 border border-gray-800">
              <span className="text-lg font-mono text-gray-700 mt-0.5">{m.num}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">{m.title}</h3>
                  <span className={`text-xs uppercase font-mono ${tierColors[m.tier]}`}>{m.tier}</span>
                </div>
                <p className="text-sm text-gray-400">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-y border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Choose Your Path</h2>
          <p className="text-gray-400 text-center mb-16">One-time payment. Lifetime access. 30-day money-back guarantee.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((t) => (
              <div key={t.name} className={`p-8 rounded-2xl bg-gradient-to-b from-gray-900 to-gray-900/50 border ${t.border} relative ${t.badge ? "ring-1 ring-amber-500/20 scale-[1.02]" : ""}`}>
                {t.badge && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full text-xs font-bold">{t.badge}</div>}
                <h3 className="text-xl font-bold">{t.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{t.tagline}</p>
                <div className="mb-6">
                  <span className="text-5xl font-bold">${t.price}</span>
                  <span className="text-gray-500 ml-1">one-time</span>
                </div>
                <p className="text-sm text-gray-400 mb-6">{t.desc}</p>
                <ul className="space-y-2.5 mb-8">
                  {t.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-amber-400 mt-0.5">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3.5 rounded-xl font-semibold transition text-lg bg-gradient-to-r ${t.color} hover:opacity-90`}>
                  Get {t.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="max-w-4xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center mb-12">Who This Is For</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-emerald-400 mb-4">✅ This IS for you if:</h3>
            <ul className="space-y-3 text-gray-300">
              {["You want to make money with AI but don't know where to start", "You're tired of watching others cash in while you wait", "You're willing to put in 1-2 hours/day for 90 days", "You want multiple income streams, not just one", "You want actionable steps, not motivational fluff"].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm"><span className="text-emerald-400 mt-1">•</span>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-400 mb-4">❌ This is NOT for you if:</h3>
            <ul className="space-y-3 text-gray-300">
              {["You want to get rich overnight with no work", "You're looking for a magic prompt that prints money", "You won't actually implement what you learn", "You think AI is a fad that's going away", "You need someone to hold your hand through every step"].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm"><span className="text-red-400 mt-1">•</span>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Email Capture */}
      <section className="border-y border-gray-800">
        <div className="max-w-xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-bold mb-4">Not ready to buy? Get the free preview.</h2>
          <p className="text-gray-400 mb-8">Module 1 is free. See the quality before you commit.</p>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="flex-1 px-5 py-3.5 rounded-xl bg-gray-900 border border-gray-700 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 text-white placeholder-gray-500" />
              <button type="submit" disabled={loading} className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 font-semibold transition disabled:opacity-50 whitespace-nowrap">
                {loading ? "Sending..." : "Get Free Preview"}
              </button>
            </form>
          ) : (
            <div className="px-6 py-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300">✅ Check your inbox! Module 1 is on its way.</div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center mb-16">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-xl border border-gray-800 overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full p-5 text-left flex items-center justify-between hover:bg-gray-900/50 transition">
                <span className="font-medium pr-4">{f.q}</span>
                <span className="text-gray-500 text-xl shrink-0">{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && <div className="px-5 pb-5 text-gray-400 text-sm">{f.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-gray-800">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">AI is the biggest money-making opportunity since the internet.</h2>
          <p className="text-xl text-gray-400 mb-8">The only question is whether you&apos;ll watch from the sidelines or get in the game.</p>
          <a href="#pricing" className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 font-semibold text-lg transition">Get Started — From $29</a>
          <p className="text-sm text-gray-600 mt-4">30-day money-back guarantee · Lifetime access · Instant delivery</p>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-5xl mx-auto px-6 text-center text-gray-500 text-sm">
          <p>© 2026 AI Money Machine. Results vary. This is education, not a guarantee of income.</p>
        </div>
      </footer>
    </main>
  );
}
