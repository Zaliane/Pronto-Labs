const plans = [
  {
    name: "Starter",
    subheading: "Perfect for trying Pronto risk-free",
    price: "£10",
    period: "/mo",
    limit: "50 responses/month",
    features: [
      "50 responses per month",
      "1 inbox connected",
      "AI lead qualification",
      "Auto-response",
      "Basic source tracking",
      "Email support",
    ],
    cta: "Get started — £10/mo",
    featured: false,
    badge: null,
  },
  {
    name: "Growth",
    subheading: "Best for active letting agents",
    price: "£30",
    period: "/mo",
    limit: "200 responses/month",
    features: [
      "200 responses per month",
      "3 inboxes connected",
      "AI lead qualification",
      "Auto-response",
      "Calendar booking (Google & Outlook)",
      "Source performance dashboard",
      "Priority support",
    ],
    cta: "Get started — £30/mo",
    featured: true,
    badge: "Most popular",
  },
  {
    name: "Pro",
    subheading: "For high-volume agencies",
    price: "£60",
    period: "/mo",
    limit: "500 responses/month",
    features: [
      "500 responses per month",
      "5 inboxes connected",
      "Everything in Growth",
      "Smart property redirects",
      "Multi-user access (up to 5)",
      "Advanced analytics",
      "Priority support",
    ],
    cta: "Get started — £60/mo",
    featured: false,
    badge: null,
  },
  {
    name: "Agency",
    subheading: "Multi-branch & unlimited scale",
    price: "£100",
    period: "/mo",
    limit: "Unlimited responses",
    features: [
      "Unlimited responses",
      "Unlimited inboxes",
      "Everything in Pro",
      "Unlimited users",
      "Dedicated account manager",
      "Custom onboarding",
      "SLA guarantee",
    ],
    cta: "Contact sales",
    featured: false,
    badge: null,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-20 px-6 bg-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="font-semibold text-[#1C1C1E] mb-5"
            style={{ fontSize: "36px", letterSpacing: "-0.02em" }}
          >
            Simple pricing. Serious results.
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Pay monthly. No setup fees. No contracts. Start from £10/month.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {plans.map((plan) => (
            <div key={plan.name} className="flex flex-col">
              <div className="h-7 flex items-center justify-center mb-3">
                {plan.badge && (
                  <span className="bg-sky-500 text-white font-medium px-3 py-1" style={{ fontSize: "11px", borderRadius: "99px" }}>
                    {plan.badge}
                  </span>
                )}
              </div>

              <div
                className={`flex flex-col flex-1 p-7 transition-all duration-200 ${
                  plan.featured
                    ? "bg-white border-2 border-sky-500 shadow-[0_4px_24px_rgba(14,165,233,0.15)]"
                    : "bg-white border border-[#E5E7EB]"
                }`}
                style={{ borderRadius: "12px" }}
              >
                <h3 className="font-semibold text-lg text-[#1C1C1E] mb-1">{plan.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{plan.subheading}</p>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-bold text-[#1C1C1E]">{plan.price}</span>
                  <span className="text-sm text-gray-500">{plan.period}</span>
                </div>
                <p className="text-xs text-gray-400 mb-6">{plan.limit}</p>

                <ul className="flex-1 space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <svg className="w-4 h-4 flex-shrink-0 text-sky-500 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.cta === "Contact sales" ? "#" : "/signup"}
                  className={`block w-full text-center py-3 px-6 font-medium text-sm transition-colors ${
                    plan.featured
                      ? "bg-sky-500 text-white hover:bg-sky-600"
                      : "border border-[#E5E7EB] text-[#1C1C1E] hover:bg-gray-50"
                  }`}
                  style={{ borderRadius: "8px" }}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
