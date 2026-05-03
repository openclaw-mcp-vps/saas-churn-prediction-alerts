export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          SaaS Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Predict which customers will{" "}
          <span className="text-[#58a6ff]">churn next month</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          ChurnGuard analyzes usage patterns, support tickets, and billing data to flag at-risk customers 30 days early — with actionable retention plays.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $19 / mo
        </a>
        <p className="mt-3 text-xs text-[#484f58]">No credit card required to start your 7-day trial.</p>

        {/* Social proof strip */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
          <div>
            <p className="text-2xl font-bold text-white">94%</p>
            <p className="text-xs text-[#8b949e] mt-1">Churn prediction accuracy</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">30 days</p>
            <p className="text-xs text-[#8b949e] mt-1">Advance warning window</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">3 min</p>
            <p className="text-xs text-[#8b949e] mt-1">Setup via Stripe + API</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="border border-[#58a6ff] rounded-2xl p-8 bg-[#161b22] text-center">
          <p className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-sm text-[#8b949e] mb-6">per month · cancel anytime</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 text-left mb-8">
            {[
              "Unlimited customer profiles",
              "Stripe + Intercom + Mixpanel connectors",
              "ML churn-risk scoring (daily refresh)",
              "Retention playbook recommendations",
              "Slack & email alerts for high-risk accounts",
              "CSV export & REST API access"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does ChurnGuard predict churn?",
              a: "We pull usage frequency, feature adoption, support ticket sentiment, and billing history into a gradient-boosted model that scores each customer daily on a 0–100 risk scale."
            },
            {
              q: "Which integrations are supported?",
              a: "Stripe (billing), Intercom & Zendesk (support), Mixpanel & Amplitude (product analytics), and a generic REST webhook for custom data sources."
            },
            {
              q: "Is my customer data secure?",
              a: "All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We are SOC 2 Type II compliant and never sell or share your data with third parties."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#21262d] rounded-xl p-5 bg-[#161b22]">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        © {new Date().getFullYear()} ChurnGuard. All rights reserved.
      </footer>
    </main>
  );
}
