"use client";
import { useState } from "react";

const modules = [
  { num: "01", title: "The AI Gold Rush — Where the Money Is", desc: "A complete map of every way people are earning with AI in 2026. We break down 15+ income streams with real revenue numbers, time investment, and difficulty ratings. You'll walk away knowing exactly which path fits your skills and schedule. Most people waste months trying random things — this module saves you from that.", tier: "starter" },
  { num: "02", title: "AI Freelancing: $0 to $5K/mo", desc: "Step-by-step system for selling AI-powered services. We cover: how to write proposals that win, pricing psychology (why $150/hr is easier to sell than $30/hr), building a portfolio in a weekend, and the exact Upwork/Fiverr templates that get responses. Includes 20+ service ideas you can start offering tomorrow.", tier: "starter" },
  { num: "03", title: "Digital Products That Sell While You Sleep", desc: "Use AI to create ebooks, Notion templates, prompt packs, checklists, and mini-courses in hours instead of months. We cover product ideation, creation workflow, pricing, and the launch sequence that generates sales from day one. One student made $2,400 in their first week with a Notion template pack.", tier: "starter" },
  { num: "04", title: "The AI Content Playbook", desc: "Build an audience that becomes an ATM. Learn to create weeks of content in hours using AI — Twitter threads, LinkedIn posts, YouTube scripts, newsletters. We cover growth tactics, monetization (sponsorships, affiliates, products), and the exact posting schedule that maximizes reach. This is how people build $10K/mo media businesses.", tier: "starter" },
  { num: "05", title: "Launch Your AI SaaS (No CS Degree Required)", desc: "Build and launch a software product powered by AI — even if you've never written code. We use no-code and AI-assisted development to go from idea to paying customers. Covers: validation (don't build something nobody wants), MVP development, landing pages, pricing, and getting your first 10 customers. This module alone has produced 3 products generating $2K+/mo.", tier: "pro" },
  { num: "06", title: "The AI Automation Agency Model", desc: "Businesses are desperate for AI automation and will pay $2K-$20K per project. Learn how to start an agency: finding clients (LinkedIn outreach, referrals, cold email), scoping projects, pricing engagements, delivering results, and scaling with subcontractors. Includes proposal templates, SOW templates, and case studies.", tier: "pro" },
  { num: "07", title: "Prompt Engineering as a Career", desc: "Companies are paying $80K-$150K for prompt engineers. Even if you don't want a full-time role, the skills translate directly to consulting ($200/hr+). Master advanced prompting techniques, build a portfolio that proves your skills, and learn how to package prompt engineering as a high-value service.", tier: "pro" },
  { num: "08", title: "AI Consulting for Non-Technical Businesses", desc: "Most businesses know they need AI but have no idea where to start. Position yourself as the person who bridges that gap. This module covers: identifying businesses that are ready to buy, the discovery call framework, creating AI roadmaps, implementation strategies, and retainer pricing. Consultants in this space charge $5K-$25K per engagement.", tier: "pro" },
  { num: "09", title: "Scaling Systems — From Side Hustle to Business", desc: "You've got income. Now turn it into a real business. Covers: automating your workflows, hiring your first VA, building SOPs, managing multiple income streams, tax optimization for digital businesses, and creating systems that run without you. This is where side hustles become businesses.", tier: "empire" },
  { num: "10", title: "The $100K/Year Playbook", desc: "Detailed roadmaps for hitting six figures with AI. We break down 5 different paths people have taken — with exact timelines, milestones, and the decisions that mattered most. Includes a quarterly planning system, accountability framework, and access to monthly masterminds where you can learn from people ahead of you.", tier: "empire" },
];

const tiers = [
  {
    name: "Starter",
    price: 29,
    tagline: "Start earning with AI",
    desc: "Perfect for beginners who want to start generating income with AI as fast as possible. Learn the fundamentals and launch your first AI side hustle.",
    features: ["4 core modules (40+ lessons)", "AI freelancing proposal templates", "Digital product launch checklist", "Content calendar + prompt library", "Community access (Discord)", "Lifetime updates"],
    color: "from-gray-600 to-gray-500",
    border: "border-gray-700",
    badge: null,
  },
  {
    name: "Pro",
    price: 79,
    tagline: "Build a real business",
    desc: "Everything in Starter plus advanced strategies for building serious, scalable AI income streams. This is where hobbyists become entrepreneurs.",
    features: ["All 8 modules (80+ lessons)", "Everything in Starter", "SaaS launch playbook + templates", "Agency client acquisition system", "Prompt engineering portfolio kit", "Consulting engagement templates", "Private Discord channel", "Monthly group Q&A calls", "Lifetime updates"],
    color: "from-amber-600 to-orange-600",
    border: "border-amber-500/30",
    badge: "MOST POPULAR",
  },
  {
    name: "Empire",
    price: 149,
    tagline: "Build your AI empire",
    desc: "The complete system. Every module, every template, every strategy — plus direct access and personalized guidance. For people who are all-in.",
    features: ["All 10 modules (100+ lessons)", "Everything in Starter + Pro", "Scaling systems + SOP templates", "Six-figure roadmap + planning system", "All templates, swipe files & toolkits", "VIP Discord channel", "Monthly group Q&A calls", "2x 30-min 1-on-1 strategy calls", "Quarterly planning workshops", "Lifetime updates + early access", "Future modules included free"],
    color: "from-yellow-500 to-amber-500",
    border: "border-yellow-500/30",
    badge: "BEST VALUE",
  },
];

const results = [
  { name: "Jake M.", result: "$4,200/mo", how: "AI freelancing on Upwork — started with zero clients", time: "Month 2", avatar: "JM" },
  { name: "Sarah L.", result: "$12,800/mo", how: "AI automation agency — landed 3 retainer clients", time: "Month 5", avatar: "SL" },
  { name: "Dev P.", result: "$2,100/mo", how: "Sells AI prompt packs and Notion templates", time: "Month 1", avatar: "DP" },
  { name: "Maria K.", result: "$8,500/mo", how: "Built an AI SaaS with no coding background", time: "Month 4", avatar: "MK" },
  { name: "Chris R.", result: "$31,000/mo", how: "AI consulting + digital product ecosystem", time: "Month 8", avatar: "CR" },
  { name: "Amy T.", result: "$6,400/mo", how: "AI content business — newsletter + sponsorships", time: "Month 3", avatar: "AT" },
];

const faqs = [
  { q: "Do I need technical skills or a CS degree?", a: "Absolutely not. The Starter tier is designed for complete beginners with zero technical background. You'll learn to leverage AI tools, not build them from scratch. The Pro and Empire tiers introduce more advanced strategies, but every step is guided with clear instructions anyone can follow." },
  { q: "How fast can I realistically start earning?", a: "Many students land their first paid gig within 1-2 weeks using the freelancing templates. Building to consistent $5K+/mo typically takes 2-3 months of focused effort (1-2 hours/day). Some students see faster results, some slower — it depends on your starting point, effort, and chosen path. Results are not guaranteed and vary significantly." },
  { q: "Which tier should I pick?", a: "If you're new to AI and want to test the waters, Starter gives you everything to earn your first dollar. Pro is our most popular tier — it's for people who want to build a real business, not just a side hustle. Empire is for people going all-in who want the complete toolkit and direct support." },
  { q: "Is this just ChatGPT tips I can find on YouTube?", a: "No. YouTube gives you scattered tips. This gives you a complete system — start to finish, with templates, scripts, and frameworks you can deploy immediately. We cover the entire AI ecosystem: automation platforms, no-code SaaS tools, content at scale, consulting frameworks, and agency models." },
  { q: "Can I upgrade my tier later?", a: "Yes! Just pay the difference between your current tier and the new one. Your access and progress carry over completely." },
  { q: "What if it doesn't work for me?", a: "We offer a 30-day money-back guarantee. If you go through the materials, put in genuine effort, and don't find value — we'll refund you, no questions asked." },
  { q: "How is this different from other AI courses?", a: "Most AI courses teach you how to use tools. We teach you how to make money with them. Every module ends with an action plan and revenue target. We're not here to make you smarter — we're here to make you richer." },
  { q: "Do I get lifetime access?", a: "Yes. Buy once, access forever. All future updates and new modules are included at no extra charge. The AI landscape moves fast — your course materials will too." },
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
            💰 500+ students already enrolled
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            The People Making Money<br />With AI Aren&apos;t Smarter.<br /><span className="gradient-text-gold">They Just Started.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-4">
            The complete, step-by-step system for turning AI into real income. Freelancing, digital products, SaaS, agencies, consulting — pick your path, follow the playbook.
          </p>
          <p className="text-lg text-amber-400 font-medium mb-10">10 modules. 100+ lessons. Real strategies that real people are using right now.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#pricing" className="px-8 py-4 rounded-xl bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 font-semibold text-lg transition">Start Learning — From $29</a>
          </div>
          <div className="flex items-center justify-center gap-8 mt-10 text-sm text-gray-500">
            <span>✓ No technical skills needed</span>
            <span>✓ 30-day guarantee</span>
            <span>✓ Lifetime access</span>
          </div>
        </div>
      </section>

      {/* The Opportunity */}
      <section className="border-y border-gray-800">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold gradient-text-gold mb-2">$4.4T</div>
              <p className="text-sm text-gray-400">Projected AI market size by 2030</p>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text-gold mb-2">97M</div>
              <p className="text-sm text-gray-400">New AI-related jobs expected</p>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text-gold mb-2">40%</div>
              <p className="text-sm text-gray-400">Of businesses actively seeking AI help</p>
            </div>
          </div>
          <p className="text-center text-gray-500 text-sm mt-8">The biggest wealth transfer of our generation is happening right now. The question isn&apos;t whether AI will create millionaires — it already is. The question is whether you&apos;ll be one of them.</p>
        </div>
      </section>

      {/* Results */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">People Like You Are Already Doing It</h2>
        <p className="text-gray-400 text-center mb-12 max-w-lg mx-auto">These aren&apos;t influencers or tech prodigies. They&apos;re normal people who decided to learn, take action, and stick with it.*</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {results.map((r) => (
            <div key={r.name} className="p-5 rounded-xl bg-gray-900/50 border border-gray-800 text-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500/20 to-amber-500/20 flex items-center justify-center text-sm font-bold mx-auto mb-3">{r.avatar}</div>
              <div className="text-2xl font-bold gradient-text-gold">{r.result}</div>
              <p className="text-sm text-gray-300 mt-2">{r.how}</p>
              <p className="text-xs text-gray-600 mt-1">{r.name} · {r.time}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-600 mt-6">*Results shown are from individual students and are not typical. Your results will vary based on effort, experience, market conditions, and many other factors. These examples are for illustrative purposes only and should not be considered as a guarantee or promise of earnings.</p>
      </section>

      {/* What You'll Learn */}
      <section className="border-y border-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">10 Modules. Zero Fluff. All Action.</h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">Every module ends with a concrete action plan and a revenue target. You won&apos;t just learn about making money with AI — you&apos;ll actually start doing it.</p>
          <div className="space-y-3">
            {modules.map((m) => (
              <div key={m.num} className="flex items-start gap-4 p-5 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-amber-500/20 transition-colors">
                <span className="text-lg font-mono text-gray-700 mt-0.5 shrink-0">{m.num}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-semibold">{m.title}</h3>
                    <span className={`text-xs uppercase font-mono px-2 py-0.5 rounded bg-gray-800 ${tierColors[m.tier]}`}>{m.tier}</span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Now */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl font-bold mb-6">The Window Is Open. It Won&apos;t Stay Open Forever.</h2>
        <div className="text-gray-400 space-y-4 text-left max-w-2xl mx-auto">
          <p>Right now, most businesses don&apos;t understand AI. That&apos;s why the opportunity is so massive — <strong className="text-white">you don&apos;t need to be the best, you just need to be there.</strong></p>
          <p>Think about the early days of the internet. The people who learned web design in 1998 weren&apos;t geniuses — they just started before everyone else. Some of them retired in their 30s.</p>
          <p>AI is that moment. The tools are free. The knowledge is available. The market is hungry. The only thing separating you from the people already earning is the decision to start.</p>
          <p className="text-amber-400 font-medium">Every week you wait, more people figure this out. The early-mover advantage shrinks. The time is now.</p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-y border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Choose Your Path</h2>
          <p className="text-gray-400 text-center mb-16">One-time payment. Lifetime access. 30-day money-back guarantee.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((t) => (
              <div key={t.name} className={`p-8 rounded-2xl bg-gradient-to-b from-gray-900 to-gray-900/50 border ${t.border} relative ${t.badge ? "ring-1 ring-amber-500/20 md:scale-[1.03]" : ""}`}>
                {t.badge && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full text-xs font-bold whitespace-nowrap">{t.badge}</div>}
                <h3 className="text-xl font-bold">{t.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{t.tagline}</p>
                <div className="mb-4">
                  <span className="text-5xl font-bold">${t.price}</span>
                  <span className="text-gray-500 ml-1">one-time</span>
                </div>
                <p className="text-sm text-gray-400 mb-6">{t.desc}</p>
                <ul className="space-y-2.5 mb-8">
                  {t.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-amber-400 mt-0.5 shrink-0">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3.5 rounded-xl font-semibold transition text-lg bg-gradient-to-r ${t.color} hover:opacity-90`}>
                  Get {t.name} Access
                </button>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-600 mt-8">All tiers include lifetime access and future updates. 30-day money-back guarantee on all purchases.</p>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="max-w-4xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center mb-12">Is This For You?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
            <h3 className="text-lg font-semibold text-emerald-400 mb-4">✅ This IS for you if:</h3>
            <ul className="space-y-3">
              {["You're excited about AI but don't know how to turn it into income", "You're willing to dedicate 1-2 hours a day to building something", "You want a proven system, not random YouTube tips", "You believe in learning by doing, not just watching", "You want multiple income streams that can grow over time", "You're ready to invest in yourself and take it seriously"].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300"><span className="text-emerald-400 mt-1 shrink-0">•</span>{item}</li>
              ))}
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20">
            <h3 className="text-lg font-semibold text-red-400 mb-4">❌ This is NOT for you if:</h3>
            <ul className="space-y-3">
              {["You expect to get rich overnight with zero effort", "You're looking for a magic button that prints money", "You won't actually do the exercises and take action", "You want someone to do all the work for you", "You're not willing to invest a few hours per week", "You think $29-149 is too much to invest in your future income"].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300"><span className="text-red-400 mt-1 shrink-0">•</span>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Email Capture */}
      <section className="border-y border-gray-800">
        <div className="max-w-xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-bold mb-4">Not ready yet? Grab the free preview.</h2>
          <p className="text-gray-400 mb-8">Get Module 1 completely free. See the quality before you commit a single dollar.</p>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="flex-1 px-5 py-3.5 rounded-xl bg-gray-900 border border-gray-700 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 text-white placeholder-gray-500" />
              <button type="submit" disabled={loading} className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 font-semibold transition disabled:opacity-50 whitespace-nowrap">
                {loading ? "Sending..." : "Send Me Module 1 (Free)"}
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
              {openFaq === i && <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{f.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-gray-800">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">A Year From Now, You&apos;ll Wish You Started Today.</h2>
          <p className="text-xl text-gray-400 mb-4">The AI revolution is happening with or without you.</p>
          <p className="text-lg text-gray-500 mb-10">The people who are earning $5K, $10K, $30K a month with AI right now? They aren&apos;t geniuses. They just started before everyone else. This is your chance to start.</p>
          <a href="#pricing" className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 font-semibold text-lg transition">Choose Your Tier — Start Today</a>
          <p className="text-sm text-gray-600 mt-4">30-day money-back guarantee · Lifetime access · Instant delivery</p>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-5xl mx-auto px-6 text-center text-gray-500 text-xs space-y-2">
          <p>© 2026 AI Money Machine. All rights reserved.</p>
          <p>Disclaimer: The income figures and results shared on this page are from individual students and are for illustrative purposes only. They are not typical results and should not be interpreted as a guarantee or promise of earnings. Your results will depend on many factors including but not limited to: your effort, experience, skills, market conditions, and business decisions. Any business involves risk and no income is guaranteed. This product provides education and information — what you do with it is up to you.</p>
        </div>
      </footer>
    </main>
  );
}
