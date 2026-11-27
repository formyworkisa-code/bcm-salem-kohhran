"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Download, Printer, RefreshCw, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type ReportKind = "monthly" | "yearly" | "bial" | "family";
type RowData = Record<string, string | number | boolean | null>;

const reportOptions: { value: ReportKind; label: string; view: string; description: string }[] = [
  { value: "monthly", label: "Monthly PRZ Summary", view: "prz_combined_monthly_summary", description: "Cash, Digital Verified, Pending, Rejected and Total Collected by month." },
  { value: "yearly", label: "Yearly PRZ Summary", view: "prz_combined_yearly_summary", description: "Annual collection totals and contributing families." },
  { value: "bial", label: "Bial-wise PRZ Summary", view: "prz_combined_bial_summary", description: "Monthly collection grouped by Bialtu." },
  { value: "family", label: "Family Householder History", view: "prz_family_payment_history", description: "Cash and digital payment history for each family householder." },
];

const columnLabels: Record<string, string> = {
  year: "Year", month: "Month", bialtu_name: "Bialtu", family_householder: "Family Householder",
  source_type: "Source", record_id: "Record ID", member_id: "Member ID", bialtu_id: "Bialtu ID",
  thawhlawmpui_total: "THAWHLAWMPUI Total", hunpui_total: "HUNPUI Total",
  thawhlawmpui_amount: "THAWHLAWMPUI", hunpui_amount: "HUNPUI", contribution_total: "Contribution Total",
  cash_total: "Cash Total", digital_verified_total: "Digital Verified", digital_pending_total: "Digital Pending",
  digital_rejected_total: "Digital Rejected", digital_submitted_total: "Digital Submitted", total_collected: "Total Collected",
  contributing_families: "Families", rejected_total: "Rejected", pending_total: "Pending", verified_total: "Verified",
};
const amountColumns = new Set(["thawhlawmpui_total", "hunpui_total", "thawhlawmpui_amount", "hunpui_amount", "contribution_total", "cash_total", "digital_verified_total", "digital_pending_total", "digital_rejected_total", "digital_submitted_total", "total_collected", "rejected_total", "pending_total", "verified_total"]);

export default function PRZReportsPage() {
  const router = useRouter();
  const [kind, setKind] = useState<ReportKind>("monthly");
  const [rows, setRows] = useState<RowData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [yearFilter, setYearFilter] = useState("all");
  const [monthFilter, setMonthFilter] = useState("all");
  const [bialFilter, setBialFilter] = useState("all");
  const [familyFilter, setFamilyFilter] = useState("all");
  const [generatedAt, setGeneratedAt] = useState("");

  const selected = reportOptions.find((item) => item.value === kind)!;

  const loadReport = useCallback(async () => {
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.replace("/admin/login");
      return;
    }
    const { data: role, error: roleError } = await supabase.rpc("get_current_admin_role");
    if (roleError || (role !== "admin" && role !== "treasurer")) {
      await supabase.auth.signOut();
      router.replace("/admin/login");
      return;
    }
    const { data, error: queryError } = await supabase.from(selected.view).select("*").limit(5000);
    if (queryError) {
      setError(queryError.message);
      setRows([]);
    } else {
      setRows((data ?? []) as RowData[]);
    }
    setLoading(false);
  }, [router, selected.view]);

  useEffect(() => { void loadReport(); }, [loadReport]);
  useEffect(() => { setGeneratedAt(new Date().toLocaleString("en-IN")); }, []);
  useEffect(() => { setYearFilter("all"); setMonthFilter("all"); setBialFilter("all"); setFamilyFilter("all"); }, [kind]);

  const uniqueValues = (key: string) => [...new Set(rows.map((row) => String(row[key] ?? "")).filter(Boolean))].sort();
  const filteredRows = useMemo(() => rows.filter((row) =>
    (yearFilter === "all" || String(row.year) === yearFilter) &&
    (monthFilter === "all" || String(row.month) === monthFilter) &&
    (bialFilter === "all" || String(row.bialtu_id) === bialFilter) &&
    (familyFilter === "all" || String(row.member_id) === familyFilter)
  ), [rows, yearFilter, monthFilter, bialFilter, familyFilter]);

  const columns = useMemo(() => {
    const preferred = ["year", "month", "bialtu_name", "family_householder", "source_type", "record_id", "thawhlawmpui_total", "thawhlawmpui_amount", "hunpui_total", "hunpui_amount", "contribution_total", "cash_total", "digital_verified_total", "digital_pending_total", "digital_rejected_total", "digital_submitted_total", "total_collected", "contributing_families"];
    const keys = new Set(filteredRows.flatMap((row) => Object.keys(row)));
    return preferred.filter((key) => keys.has(key));
  }, [filteredRows]);

  function displayValue(key: string, value: RowData[string]) {
    if (value === null || value === undefined || value === "") return "—";
    if (amountColumns.has(key)) return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(Number(value));
    return String(value);
  }

  function printReport() {
    window.print();
  }

  return (
    <main className="min-h-screen bg-[#fbf7f1] text-[#35272a]">
      <header className="report-hide border-b border-[#eadfd5] bg-white"><div className="container flex min-h-[72px] items-center justify-between"><strong>BCM SALEM · ADMIN REPORTS</strong><Link href="/admin" className="inline-flex items-center gap-2 text-sm font-semibold text-[#552431]"><ArrowLeft size={16}/> Dashboard</Link></div></header>
      <section className="container max-w-6xl py-10 md:py-14">
        <div className="report-hide"><p className="text-xs font-extrabold tracking-[.18em] text-[#9a7650]">PRZ REPORT CENTRE</p><h1 className="mt-2 text-3xl font-extrabold">PRZ Reports</h1><p className="mt-3 text-sm leading-6 text-[#76696a]">Monthly, yearly, Bial-wise leh family payment history report-te.</p></div>

        <div className="report-hide mt-6 flex flex-wrap items-center gap-3">
          <button onClick={printReport} disabled={loading || filteredRows.length === 0} className="inline-flex items-center gap-2 rounded-full bg-[#783747] px-5 py-3 text-sm font-bold text-white disabled:opacity-50"><Download size={16}/> Print / Save as PDF</button>
          <button onClick={printReport} disabled={loading || filteredRows.length === 0} className="inline-flex items-center gap-2 rounded-full border border-[#d9c9bd] bg-white px-5 py-3 text-sm font-bold disabled:opacity-50"><Printer size={16}/> Print</button>
          <button onClick={() => void loadReport()} disabled={loading} className="inline-flex items-center gap-2 rounded-full border border-[#d9c9bd] bg-white px-4 py-3 text-sm font-semibold disabled:opacity-50"><RefreshCw size={15}/> Refresh</button>
        </div>
        <p className="report-hide mt-2 text-xs text-[#897b7d]">PDF siam nan Print / Save as PDF click la; browser print dialog-ah “Save as PDF” thlang rawh.</p>

        <section className="report-hide mt-7 rounded-2xl border border-[#eadfd5] bg-white p-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="text-xs font-bold text-[#75696a]">Report type<select value={kind} onChange={(e) => setKind(e.target.value as ReportKind)} className="mt-2 w-full rounded-xl border border-[#e7d9cf] bg-white px-3 py-3 text-sm text-[#35272a]">{reportOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
            <label className="text-xs font-bold text-[#75696a]">Year<select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} className="mt-2 w-full rounded-xl border border-[#e7d9cf] bg-white px-3 py-3 text-sm text-[#35272a]"><option value="all">All years</option>{uniqueValues("year").map((value) => <option key={value}>{value}</option>)}</select></label>
            <label className="text-xs font-bold text-[#75696a]">Month<select value={monthFilter} onChange={(e) => setMonthFilter(e.target.value)} className="mt-2 w-full rounded-xl border border-[#e7d9cf] bg-white px-3 py-3 text-sm text-[#35272a]"><option value="all">All months</option>{uniqueValues("month").map((value) => <option key={value}>{value}</option>)}</select></label>
            <label className="text-xs font-bold text-[#75696a]">Bialtu<select value={bialFilter} onChange={(e) => setBialFilter(e.target.value)} className="mt-2 w-full rounded-xl border border-[#e7d9cf] bg-white px-3 py-3 text-sm text-[#35272a]"><option value="all">All Bialtu</option>{[...new Map(rows.map((row) => [String(row.bialtu_id), String(row.bialtu_name ?? row.bialtu_id)])).entries()].filter(([id]) => id !== "undefined").map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>
          </div>
          {kind === "family" && <label className="mt-4 block max-w-md text-xs font-bold text-[#75696a]">Family Householder<select value={familyFilter} onChange={(e) => setFamilyFilter(e.target.value)} className="mt-2 w-full rounded-xl border border-[#e7d9cf] bg-white px-3 py-3 text-sm text-[#35272a]"><option value="all">All families</option>{[...new Map(rows.map((row) => [String(row.member_id), String(row.family_householder ?? row.member_id)])).entries()].filter(([id]) => id !== "undefined").map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>}
        </section>

        <section id="prz-report-print" className="mt-7 rounded-2xl border border-[#eadfd5] bg-white p-5 md:p-7">
          <div className="mb-5 border-b border-[#eadfd5] pb-4"><p className="text-xs font-extrabold tracking-[.16em] text-[#9a7650]">BCM SALEM KOHHRAN</p><h2 className="mt-2 text-xl font-extrabold">{selected.label}</h2><p className="mt-1 text-sm text-[#827577]">{selected.description}</p><p className="mt-2 text-xs text-[#9a8d8e]">Rows: {filteredRows.length} · Generated: {generatedAt || "—"}</p></div>
          {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><strong>Report loading error:</strong> {error}</div>}
          {loading ? <p className="py-10 text-center text-sm text-[#827577]">Report data loading...</p> : !error && filteredRows.length === 0 ? <p className="py-10 text-center text-sm text-[#827577]">Report data a la awm lo, emaw filter mil data a awm lo.</p> : !error && <div className="overflow-x-auto"><table className="w-full min-w-[760px] border-collapse text-left text-xs"><thead><tr className="bg-[#f7edf0]">{columns.map((key) => <th key={key} className="border-b border-[#eadfd5] px-3 py-3 font-extrabold text-[#552431]">{columnLabels[key] ?? key}</th>)}</tr></thead><tbody>{filteredRows.map((row, index) => <tr key={`${String(row.record_id ?? row.member_id ?? index)}-${index}`} className="even:bg-[#fffaf6]">{columns.map((key) => <td key={key} className="border-b border-[#f0e8e1] px-3 py-3">{displayValue(key, row[key])}</td>)}</tr>)}</tbody></table></div>}
          <p className="mt-5 border-t border-[#eadfd5] pt-4 text-xs leading-6 text-[#806b50]">Total Collected = Cash Total + Digital Verified Total. Digital Pending leh Rejected amount chu separate-a tarlan a ni; collected total-ah telh loh tur.</p>
        </section>
        <div className="report-hide mt-5 flex items-center gap-2 text-xs text-[#887b7d]"><ShieldCheck size={14}/> Admin/Treasurer sign-in leh database permission ngai.</div>
      </section>
    </main>
  );
}
