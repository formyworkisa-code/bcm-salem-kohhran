"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Banknote, CalendarDays, ChartNoAxesCombined, ClipboardList, FileText, LogOut, RefreshCw, ShieldCheck, Users } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type ReportRow = {
  member_id: number;
  cash_total: number | string | null;
  digital_pending_total: number | string | null;
  total_collected: number | string | null;
};

const links = [
  { title: "PRZ Reports", detail: "Monthly, yearly, Bial-wise and family history", href: "/admin/prz-reports", icon: ChartNoAxesCombined },
  { title: "PRZ Monthly Schedule", detail: "Configure monthly opening and closing periods", href: "/admin/prz-schedule", icon: CalendarDays },
  { title: "Public Website", detail: "Return to BCM Salem Kohhran homepage", href: "/", icon: ArrowUpRight },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [total, setTotal] = useState(0);
  const [cash, setCash] = useState(0);
  const [pending, setPending] = useState(0);
  const [families, setFamilies] = useState(0);
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.replace("/admin/login");
      return;
    }

    const { data: currentRole, error: roleError } = await supabase.rpc("get_current_admin_role");
    if (roleError || (currentRole !== "admin" && currentRole !== "treasurer")) {
      await supabase.auth.signOut();
      router.replace("/admin/login");
      return;
    }
    setRole(currentRole);

    const { data, error: queryError } = await supabase
      .from("prz_combined_report_view")
      .select("member_id, cash_total, digital_pending_total, total_collected");

    if (queryError) {
      setError(queryError.message);
      setLoading(false);
      return;
    }

    const rows = (data ?? []) as ReportRow[];
    setTotal(rows.reduce((sum, row) => sum + Number(row.total_collected ?? 0), 0));
    setCash(rows.reduce((sum, row) => sum + Number(row.cash_total ?? 0), 0));
    setPending(rows.reduce((sum, row) => sum + Number(row.digital_pending_total ?? 0), 0));
    setFamilies(new Set(rows.map((row) => row.member_id)).size);
    setLoading(false);
  }, [router]);

  useEffect(() => { void loadDashboard(); }, [loadDashboard]);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  const money = (amount: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(amount);
  const cards = [
    { label: "Total collected", value: money(total), note: "Cash + verified digital", icon: Banknote },
    { label: "Cash PRZ", value: money(cash), note: "Admin cash entries", icon: ClipboardList },
    { label: "Digital pending", value: money(pending), note: "Awaiting verification", icon: CalendarDays },
    { label: "Families recorded", value: String(families), note: "Unique family householders", icon: Users },
  ];

  return (
    <main className="min-h-screen bg-[#fbf7f1] text-[#35272a]">
      <header className="border-b border-[#eadfd5] bg-white"><div className="container flex min-h-[76px] items-center justify-between gap-4"><div><p className="text-xs font-extrabold tracking-[.18em] text-[#783747]">BCM SALEM KOHHRAN</p><p className="mt-1 text-sm font-semibold">Administration · {role || "Checking access..."}</p></div><button onClick={handleSignOut} className="inline-flex items-center gap-2 rounded-full border border-[#e7d9cf] px-4 py-2 text-sm font-semibold text-[#552431]"><LogOut size={15}/> Sign out</button></div></header>
      <section className="container py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-extrabold tracking-[.18em] text-[#9a7650]">ADMIN OVERVIEW</p><h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">PRZ Dashboard</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-[#76696a]">Kohhran PRZ collection leh report-te vawnfaina tur dashboard.</p></div><button onClick={() => void loadDashboard()} disabled={loading} className="inline-flex items-center gap-2 rounded-full border border-[#e5d7c8] bg-white px-4 py-2 text-xs font-bold text-[#765d36] disabled:opacity-50"><RefreshCw size={15}/> Refresh</button></div>
        {error && <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><strong>Data connection issue:</strong> {error}<p className="mt-2 text-xs">Check report view permissions and database setup.</p></div>}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(({ label, value, note, icon: Icon }) => <article key={label} className="rounded-2xl border border-[#eadfd5] bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-[#75696a]">{label}</span><span className="rounded-xl bg-[#f7edf0] p-2 text-[#783747]"><Icon size={19}/></span></div><p className="mt-5 text-2xl font-extrabold">{loading ? "Loading..." : value}</p><p className="mt-1 text-xs text-[#928587]">{note}</p></article>)}</div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_.85fr]"><section className="rounded-2xl border border-[#eadfd5] bg-white p-6"><h2 className="text-lg font-extrabold">Administration links</h2><p className="mt-1 text-sm text-[#827577]">Select the area you want to manage.</p><div className="mt-5 divide-y divide-[#f0e8e1]">{links.map(({ title, detail, href, icon: Icon }) => <Link key={title} href={href} className="flex items-center justify-between gap-4 py-4 transition hover:bg-[#fffaf6]"><span className="flex items-center gap-3"><span className="rounded-xl bg-[#f7edf0] p-3 text-[#783747]"><Icon size={20}/></span><span><strong className="block text-sm">{title}</strong><span className="mt-1 block text-xs leading-5 text-[#887b7d]">{detail}</span></span></span><ArrowUpRight size={18} className="shrink-0 text-[#9a7650]"/></Link>)}</div></section>
          <aside className="rounded-2xl border border-[#e5d7c8] bg-[#fffaf2] p-6"><div className="flex items-center gap-2 text-[#783747]"><FileText size={19}/><h2 className="font-extrabold">Important note</h2></div><p className="mt-3 text-sm leading-7 text-[#6f6060]">Dashboard data chu Supabase combined report view atanga lak a ni. Login leh role verification a kal mek.</p><p className="mt-4 rounded-xl bg-white/80 p-4 text-xs leading-6 text-[#806b50]">Total Collected-ah Cash leh Digital Verified payment chauh tel tur a ni. Pending leh Rejected amount chu separate-a display tur a ni.</p></aside>
        </div>
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#9a8d8e]"><ShieldCheck size={14}/> BCM Salem Kohhran · Secure Administration</div>
      </section>
    </main>
  );
}
