const steps = [
  {
    title: "Connect your inbox",
    description: "Sign in with Google or Microsoft. Pronto gets read and send access to your enquiry inbox only.",
  },
  {
    title: "Add your properties",
    description: "List your active properties so Pronto knows what you're marketing and can match leads to listings.",
  },
  {
    title: "Connect your calendar",
    description: "Link Google Calendar or Outlook so Pronto can propose real viewing slots in every response.",
  },
  {
    title: "Watch it work",
    description: "Every new enquiry is qualified, responded to, and tracked. Your team only touches leads that need them.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="font-semibold text-[#1C1C1E] mb-5"
            style={{ fontSize: "36px", letterSpacing: "-0.02em" }}
          >
            Live in under 10 minutes.
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            No developer needed. No IT team required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-3.5 left-full w-full h-px bg-gray-200 -translate-x-5 z-0" />
              )}
              <div className="relative z-10">
                <div className="w-7 h-7 bg-[#1C1C1E] text-white text-xs font-semibold rounded-full flex items-center justify-center mb-5">
                  {index + 1}
                </div>
                <h3 className="font-semibold text-[#1C1C1E] text-base mb-2.5">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
