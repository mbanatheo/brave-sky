"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface SignOutButtonProps {
  redirectTo?: string;
}

/**
 * Signs out the active Supabase session and returns to the specified login route.
 */
export function SignOutButton({
  redirectTo = "/clients/login",
}: SignOutButtonProps) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push(redirectTo);
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={isSigningOut}
      className="inline-flex items-center gap-2 rounded-lg border border-[#153628]/20 bg-white px-3.5 py-2 text-sm font-medium text-[#153628] transition hover:bg-[#edf2e6] disabled:opacity-60"
    >
      {isSigningOut ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <LogOut className="h-4 w-4" />
      )}
      {isSigningOut ? "Signing out..." : "Sign out"}
    </button>
  );
}
