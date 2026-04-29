export default function CTA() {
  return (
    <section className="bg-[#1C1C1E] py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-white mb-6 leading-tight font-semibold" style={{ fontSize: "40px", letterSpacing: "-0.02em" }}>
          Ready to stop missing enquiries?
        </h2>
        <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
          Connect your inbox in 10 minutes. Pronto handles everything from there.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a href="/signup" className="bg-sky-500 text-white px-7 py-3.5 rounded-lg font-medium hover:bg-sky-600 transition-colors">
            Get started
          </a>
          <a href="#" className="border border-gray-600 text-white px-7 py-3.5 rounded-lg font-medium hover:border-gray-400 transition-colors">
            Book a demo
          </a>
        </div>
      </div>
    </section>
  );
}
