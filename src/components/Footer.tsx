function LogoMark() {
  return (
    <div
      className="flex items-center justify-center bg-sky-500 flex-shrink-0"
      style={{ width: 32, height: 32, borderRadius: 8 }}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M10.5 2L4 10h5.5L8 16L15 8H9.5L10.5 2Z" fill="white" />
      </svg>
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="bg-white border-t border-gray-100 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-base" style={{ letterSpacing: "-0.02em" }}>
            <span className="font-semibold text-[#0D0D0D]">Pronto</span>
            <span className="font-normal text-[#6B7280] ml-[3px]">Labs</span>
          </span>
        </a>

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Pronto Labs Ltd. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <a href="#" className="text-sm text-gray-500 hover:text-[#1C1C1E] transition-colors">Privacy</a>
          <a href="#" className="text-sm text-gray-500 hover:text-[#1C1C1E] transition-colors">Terms</a>
          <a href="#" className="text-sm text-gray-500 hover:text-[#1C1C1E] transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
