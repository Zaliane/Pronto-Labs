"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";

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

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/");
  }

  return (
    <nav className="sticky top-0 z-50 bg-[#1C1C1E]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-base" style={{ letterSpacing: "-0.02em" }}>
            <span className="font-semibold text-white">Pronto</span>
            <span className="font-normal text-[#6B7280] ml-[3px]">Labs</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-[#9CA3AF] hover:text-white text-sm font-[450] transition-colors">How it works</a>
          <a href="#features" className="text-[#9CA3AF] hover:text-white text-sm font-[450] transition-colors">Features</a>
          <a href="#pricing" className="text-[#9CA3AF] hover:text-white text-sm font-[450] transition-colors">Pricing</a>
          <a href="#contact" className="text-[#9CA3AF] hover:text-white text-sm font-[450] transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <a
                href="/dashboard"
                className="text-sm text-white font-medium px-4 py-2 rounded-lg transition-colors hover:bg-sky-600"
                style={{ backgroundColor: "#0EA5E9" }}
              >
                Dashboard
              </a>
              <button
                onClick={handleSignOut}
                className="text-sm text-[#9CA3AF] hover:text-white font-medium transition-colors px-3 py-2"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <a href="/login" className="text-sm text-white px-4 py-2 rounded-lg transition-colors font-medium border border-[#3F3F46] bg-transparent hover:bg-[#2C2C2E]">
                Sign in
              </a>
              <a href="/signup" className="text-sm text-white bg-sky-500 px-4 py-2 rounded-lg hover:bg-sky-600 transition-colors font-medium">
                Get started
              </a>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
