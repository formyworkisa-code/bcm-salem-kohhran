"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LockKeyhole, Mail, Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();

    const { data, error: loginError } = await supabase.auth.signInWithPassword({ email, password });
    if (loginError || !data.user) {
      setError(loginError?.message ?? "Login failed. Please try again.");
      setLoading(false);
      return;
    }

    // This SECURITY DEFINER RPC checks the signed-in user's role without exposing admin_roles.
    const { data: role, error: roleError } = await supabase.rpc("get_current_admin_role");
    if (roleError || (role !== "admin" && role !== "treasurer")) {
      await supabase.auth.signOut();
      setError(roleError?.message ?? "Admin or Treasurer permission was not found.");
      setLoading(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fbf7f1] px-5 py-10 text-[#35272a]">
      <section className="w-full max-w-md rounded-3xl border border-[#eadfd5] bg-white p-7 shadow-sm sm:p-9">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7edf0] text-[#783747]"><LockKeyhole size={27} /></div>
          <p className="mt-5 text-xs font-extrabold tracking-[.18em] text-[#783747]">BCM SALEM KOHHRAN</p>
          <h1 className="mt-3 text-2xl font-extrabold">Admin Login</h1>
          <p className="mt-2 text-sm text-[#827577]">Administration portal-ah lutna turin login rawh.</p>
        </div>
        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label htmlFor="admin-email" className="mb-2 block text-sm font-semibold">Email Address</label>
            <div className="flex items-center gap-3 rounded-xl border border-[#e7d9cf] px-4">
              <Mail size={18} className="text-[#9a7650]" />
              <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Admin email" className="w-full py-3.5 text-sm outline-none" />
            </div>
          </div>
          <div>
            <label htmlFor="admin-password" className="mb-2 block text-sm font-semibold">Password</label>
            <div className="flex items-center gap-3 rounded-xl border border-[#e7d9cf] px-4">
              <LockKeyhole size={18} className="text-[#9a7650]" />
              <input id="admin-password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" className="w-full py-3.5 text-sm outline-none" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-[#887b7d]" aria-label="Toggle password visibility">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
          </div>
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={loading} className="w-full rounded-xl bg-[#783747] py-3.5 text-sm font-bold text-white transition hover:bg-[#552431] disabled:opacity-60">{loading ? "Signing in..." : "Login"}</button>
        </form>
        <p className="mt-7 text-center text-xs text-[#9a8d8e]">BCM Salem Kohhran · Secure Administration</p>
        <p className="mt-4 text-center text-xs"><Link href="/" className="text-[#783747] underline">Back to website</Link></p>
      </section>
    </main>
  );
}
