"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function OnboardingPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push("/login");
      } else {
        setChecking(false);
      }
    });
  }, [router]);

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  if (checking) return null;

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
      <div className="text-center">
        <a href="/" className="flex items-center justify-center gap-2.5 mb-8">
          <div className="flex items-center justify-center bg-sky-500" style={{ width: 32, height: 32, borderRadius: 8 }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M10.5 2L4 10h5.5L8 16L15 8H9.5L10.5 2Z" fill="white" />
            </svg>
          </div>
          <span style={{ fontSize: "16px", letterSpacing: "-0.02em" }}>
            <span className="font-semibold text-[#0D0D0D]">Pronto</span>
            <span className="font-normal text-[#6B7280] ml-[3px]">Labs</span>
          </span>
        </a>
        <h1 className="font-semibold text-[#1C1C1E] mb-3" style={{ fontSize: "28px", letterSpacing: "-0.02em" }}>
          Let&apos;s get you set up
        </h1>
        <p className="text-[#6B7280] mb-8" style={{ fontSize: "15px" }}>Onboarding coming soon.</p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="/dashboard"
            className="bg-sky-500 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-sky-600 transition-colors"
            style={{ fontSize: "14px" }}
          >
            Go to dashboard
          </a>
          <button
            onClick={handleSignOut}
            className="text-[#6B7280] hover:text-[#1C1C1E] transition-colors"
            style={{ fontSize: "14px" }}
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
