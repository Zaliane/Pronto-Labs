const portals = [
  { name: "Rightmove", logo: "https://www.google.com/s2/favicons?domain=rightmove.co.uk&sz=128" },
  { name: "Zoopla", logo: "https://www.google.com/s2/favicons?domain=zoopla.co.uk&sz=128" },
  { name: "OnTheMarket", logo: "https://www.google.com/s2/favicons?domain=onthemarket.com&sz=128" },
  { name: "Gmail", logo: "https://www.google.com/s2/favicons?domain=gmail.com&sz=128" },
  { name: "Outlook", logo: "https://www.google.com/s2/favicons?domain=outlook.com&sz=128" },
];

export default function Hero() {
  return (
    <section className="relative bg-[#F8F9FA] py-20 px-6 overflow-hidden">
      <div className="relative max-w-4xl mx-auto text-center">
        <h1
          className="font-semibold text-[#1C1C1E] mb-7 leading-[1.1]"
          style={{ fontSize: "56px", letterSpacing: "-0.03em" }}
        >
          Every property enquiry.<br />
          <span className="text-sky-500">Handled automatically.</span>
        </h1>

        <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
          Pronto connects to your Gmail or Outlook inbox and automatically qualifies leads, responds to enquiries, and books viewings — so your team focuses on closing, not chasing.
        </p>

        <div className="flex items-center justify-center gap-4 mb-16">
          <a href="/signup" className="bg-[#1C1C1E] text-white px-7 py-3.5 rounded-lg font-medium hover:bg-gray-800 transition-colors">
            Get started
          </a>
          <a href="#" className="border border-gray-300 text-[#1C1C1E] px-7 py-3.5 rounded-lg font-medium hover:bg-white transition-colors">
            See a demo
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-200 pt-12 mb-14">
          {[
            { value: "2 min", label: "avg response time" },
            { value: "91%", label: "auto-responded" },
            { value: "3×", label: "more viewings booked" },
            { value: "£0", label: "setup cost" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-[#1C1C1E]">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1.5">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-6">
          <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">Handles enquiries from</p>
          <div className="flex items-end justify-center gap-8 flex-wrap">
            {portals.map((portal) => (
              <div key={portal.name} className="flex flex-col items-center gap-2 group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={portal.logo} alt={portal.name} className="h-7 w-auto" />
                <span className="text-gray-400 group-hover:text-gray-600 transition-colors duration-200" style={{ fontSize: "11px" }}>
                  {portal.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
