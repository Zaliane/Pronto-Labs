"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

function getStrength(pw: string): { score: number; color: string; label: string } {
  if (!pw) return { score: 0, color: "#E5E7EB", label: "" };
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  const map = [
    { color: "#E5E7EB", label: "" },
    { color: "#EF4444", label: "Weak" },
    { color: "#F59E0B", label: "Fair" },
    { color: "#10B981", label: "Good" },
    { color: "#10B981", label: "Strong" },
  ];
  return { score: s, ...map[s] };
}

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agencyName, setAgencyName] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const strength = getStrength(password);

  // Redirect to dashboard if already logged in
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) router.push("/dashboard");
    });
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { agency_name: agencyName },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (authError) {
      setLoading(false);
      setError(authError.message);
      return;
    }

    // Insert agency record using the new user's ID
    if (data.user) {
      await supabase.from("agencies").insert({
        id: data.user.id,
        name: agencyName,
        email,
      });
    }

    setLoading(false);

    // If email confirmation is disabled, session is created immediately
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      router.push("/onboarding");
    } else {
      setMessage("Check your email to confirm your account, then sign in.");
    }
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>

      {/* Left panel — charcoal */}
      <div
        className="hidden md:flex flex-col justify-between px-12 py-10 relative overflow-hidden"
        style={{ width: "55%", backgroundColor: "#1C1C1E", flexShrink: 0 }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <a href="/" className="relative flex items-center gap-2.5">
          <div className="flex items-center justify-center bg-sky-500 flex-shrink-0" style={{ width: 32, height: 32, borderRadius: 8 }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M10.5 2L4 10h5.5L8 16L15 8H9.5L10.5 2Z" fill="white" />
            </svg>
          </div>
          <span style={{ fontSize: "15px", letterSpacing: "-0.02em" }}>
            <span className="font-semibold text-white">Pronto</span>
            <span className="font-normal ml-[3px]" style={{ color: "#6B7280" }}>Labs</span>
          </span>
        </a>

        <div className="relative">
          <h2
            className="text-white font-semibold mb-4 leading-[1.1]"
            style={{ fontSize: "42px", letterSpacing: "-0.03em" }}
          >
            Every enquiry.<br />Answered.
          </h2>
          <p style={{ fontSize: "16px", color: "#9CA3AF", lineHeight: 1.6 }}>
            Set up in 10 minutes. Your first response goes out today.
          </p>
        </div>

        <div className="relative flex items-end gap-10">
          {[
            { value: "2 min", label: "avg response time" },
            { value: "91%", label: "auto-responded" },
            { value: "£0", label: "setup cost" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-white font-bold" style={{ fontSize: "28px", letterSpacing: "-0.02em" }}>{stat.value}</div>
              <div style={{ fontSize: "12px", color: "#6B7280", marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — white */}
      <div className="flex-1 flex items-center justify-center bg-white px-8 py-10">
        <div className="w-full" style={{ maxWidth: 360 }}>
          <h1 className="font-semibold text-[#0D0D0D] mb-1" style={{ fontSize: "24px", letterSpacing: "-0.02em" }}>
            Create your account
          </h1>
          <p className="text-[#6B7280] mb-7" style={{ fontSize: "13px" }}>
            Start from £10/month. No contracts.
          </p>

          {error && (
            <div className="mb-4 px-3 py-2.5 rounded-lg text-red-700 bg-red-50 border border-red-200" style={{ fontSize: "13px" }}>
              {error}
            </div>
          )}
          {message && (
            <div className="mb-4 px-3 py-2.5 rounded-lg text-green-700 bg-green-50 border border-green-200" style={{ fontSize: "13px" }}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-medium text-[#374151] mb-1.5" style={{ fontSize: "13px" }}>
                Agency name
              </label>
              <input
                type="text"
                placeholder="Fox & Knight Lettings"
                autoComplete="organization"
                value={agencyName}
                onChange={(e) => setAgencyName(e.target.value)}
                required
                className="w-full border border-[#E5E7EB] text-[#1C1C1E] placeholder-[#9CA3AF] transition-all"
                style={{ borderRadius: 8, padding: "10px 14px", fontSize: 14, outline: "none" }}
                onFocus={(e) => { e.target.style.borderColor = "#0EA5E9"; e.target.style.boxShadow = "0 0 0 3px rgba(14,165,233,0.15)"; }}
                onBlur={(e) => { e.target.style.borderColor = "#E5E7EB"; e.target.style.boxShadow = "none"; }}
              />
            </div>

            <div>
              <label className="block font-medium text-[#374151] mb-1.5" style={{ fontSize: "13px" }}>
                Email
              </label>
              <input
                type="email"
                placeholder="you@agency.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-[#E5E7EB] text-[#1C1C1E] placeholder-[#9CA3AF] transition-all"
                style={{ borderRadius: 8, padding: "10px 14px", fontSize: 14, outline: "none" }}
                onFocus={(e) => { e.target.style.borderColor = "#0EA5E9"; e.target.style.boxShadow = "0 0 0 3px rgba(14,165,233,0.15)"; }}
                onBlur={(e) => { e.target.style.borderColor = "#E5E7EB"; e.target.style.boxShadow = "none"; }}
              />
            </div>

            <div>
              <label className="block font-medium text-[#374151] mb-1.5" style={{ fontSize: "13px" }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full border border-[#E5E7EB] text-[#1C1C1E] placeholder-[#9CA3AF] transition-all pr-10"
                  style={{ borderRadius: 8, padding: "10px 14px", fontSize: 14, outline: "none" }}
                  onFocus={(e) => { e.target.style.borderColor = "#0EA5E9"; e.target.style.boxShadow = "0 0 0 3px rgba(14,165,233,0.15)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "#E5E7EB"; e.target.style.boxShadow = "none"; }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>

              {password.length > 0 && (
                <div className="mt-2">
                  <div className="w-full h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: "#E5E7EB" }}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${(strength.score / 4) * 100}%`, backgroundColor: strength.color }}
                    />
                  </div>
                  {strength.label && (
                    <p className="mt-1" style={{ fontSize: "11px", color: strength.color }}>{strength.label}</p>
                  )}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-sky-500 text-white font-medium hover:bg-sky-600 transition-colors disabled:opacity-60"
              style={{ borderRadius: 8, height: 44, fontSize: 14, fontWeight: 500 }}
            >
              {loading ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p className="text-center mt-3" style={{ fontSize: "11px", color: "#9CA3AF" }}>
            By signing up you agree to our{" "}
            <a href="#" className="hover:text-[#6B7280] underline transition-colors">Terms of Service</a>{" "}
            and{" "}
            <a href="#" className="hover:text-[#6B7280] underline transition-colors">Privacy Policy</a>
          </p>

          <p className="text-center mt-5" style={{ fontSize: "13px", color: "#6B7280" }}>
            Already have an account?{" "}
            <a href="/login" className="text-sky-500 hover:text-sky-600 font-medium transition-colors">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
