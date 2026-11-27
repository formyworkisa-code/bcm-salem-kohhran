"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, CalendarClock, CheckCircle2, Info, Wallet } from "lucide-react";

const thawhlawmpuiCategories = ["PRZ", "RAMTHIM", "TUALCHHUNG", "BUILDING"];
const hunpuiCategories = ["KRISMAS", "KUM THAR", "MISSIONARY DAY", "GOOD FRIDAY", "ETC."];

// Demo-only options. Replace with the authorised Bialtu directory from the database.
const bialtuOptions = [
  { value: "demo-rawngbawltu", label: "DEMO – Rawngbawltu (sample)" },
  { value: "demo-upa-bial", label: "DEMO – Upa Bial (sample)" }
];

const money = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(amount || 0);

export default function PRZPage() {
  const [familyName, setFamilyName] = useState("");
  const [bialtu, setBialtu] = useState("");
  const [thawhlawmpuiAmount, setThawhlawmpuiAmount] = useState("");
  const [hunpuiAmount, setHunpuiAmount] = useState("");
  const [review, setReview] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const thawhlawmpuiTotal = Number(thawhlawmpuiAmount) || 0;
  const hunpuiTotal = Number(hunpuiAmount) || 0;
  const total = useMemo(() => thawhlawmpuiTotal + hunpuiTotal, [thawhlawmpuiTotal, hunpuiTotal]);

  function handleReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReview(true);
    setSubmitted(false);
  }

  return (
    <main className="min-h-screen bg-[#fbf7f1]">
      <header className="border-b border-[#eee4d8] bg-white">
        <div className="container flex min-h-[76px] items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/bcm-logo.png" alt="BCM logo" width={54} height={54} className="h-12 w-12 object-contain" />
            <span><strong className="block text-sm tracking-wider">BCM SALEM</strong><span className="text-[10px] tracking-[.25em] text-[#552431]">K O H H R A N</span></span>
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#552431]"><ArrowLeft size={17}/> Homepage</Link>
        </div>
        <div className="gold-line"/>
      </header>

      <section className="container max-w-3xl py-10 sm:py-14">
        <div className="mb-8 text-center">
          <span className="eyebrow">Monthly Digital Contribution</span>
          <h1 className="section-title">Pathian Ram Zauna (PRZ)</h1>
          <p className="mx-auto max-w-xl text-sm leading-7 text-[#6f6f6f]">Thla tin contribution period thar a awm ang. Opening leh closing hun chhung chauh member-in a duh zat a thehlut thei ang.</p>
        </div>

        <div className="mb-6 rounded-2xl border border-[#d8c5ad] bg-[#fffaf0] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-bold"><CalendarClock className="text-[#783747]" size={21}/> Current Monthly Period</div>
            <span className="rounded-full bg-[#e7f5e9] px-3 py-1 text-xs font-extrabold tracking-wide text-[#28713c]">OPEN · DEMO</span>
          </div>
          <p className="mt-2 text-sm text-[#6f6249]">Prototype period: {new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(new Date())}</p>
          <p className="mt-1 text-xs leading-5 text-[#887958]">Opening leh closing hun chu Admin schedule-in a control ang. Tunah demo status chauh a ni; backend scheduler la connect lo.</p>
        </div>

        <div className="mb-6 flex gap-3 rounded-2xl border border-[#e5d7c8] bg-white p-4 text-sm leading-6 text-[#6c5426]">
          <Info className="mt-0.5 shrink-0" size={19}/>
          <p><strong>Contribution rule:</strong> THAWHLAWMPUI leh HUNPUI category pahnih an awm. Category tinah amount pakhat chauh a awm; member-in a duh zat a enter. Category hnuaia item-te hi detail chauh an ni, amount hran hran an nei lo.</p>
        </div>

        <form onSubmit={handleReview} className="space-y-6">
          <section className="rounded-2xl border border-[#eee4d8] bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-lg font-bold">Contributor Information</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold">Family / Member Name
                <input required value={familyName} onChange={(e) => setFamilyName(e.target.value)} placeholder="Family emaw member hming" className="mt-2 w-full rounded-xl border border-[#ddd0c5] px-4 py-3 font-normal outline-none focus:border-[#783747]"/>
              </label>
              <label className="block text-sm font-semibold">Bialtu Hming
                <select required value={bialtu} onChange={(e) => setBialtu(e.target.value)} className="mt-2 w-full rounded-xl border border-[#ddd0c5] bg-white px-4 py-3 font-normal outline-none focus:border-[#783747]">
                  <option value="">Bialtu thlang rawh</option>
                  {bialtuOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
                <span className="mt-1 block text-xs font-normal text-[#783747]">Sample list chauh a ni; official Bialtu list dah belh tur.</span>
              </label>
            </div>
          </section>

          <section className="rounded-2xl border border-[#eee4d8] bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div><span className="eyebrow">Category 1</span><h2 className="mt-1 text-xl font-bold">THAWHLAWMPUI</h2></div>
              <span className="rounded-full bg-[#f3e9dc] px-3 py-1 text-xs font-bold text-[#552431]">Amount pakhat</span>
            </div>
            <p className="mt-2 text-sm text-[#777]">A hnuaia contribution detail-te select rawh. Amount field pakhat chauh a ni.</p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {thawhlawmpuiCategories.map((item) => (
                <span key={item} className="flex min-h-12 items-center rounded-xl border border-[#e9dfd4] px-3 py-3 text-sm font-semibold text-[#555]">
                  {item}
                </span>
              ))}
            </div>
            <label className="mt-6 block text-sm font-semibold">THAWHLAWMPUI Amount (₹)
              <input type="number" min="0" step="0.01" inputMode="decimal" value={thawhlawmpuiAmount} onChange={(e) => setThawhlawmpuiAmount(e.target.value)} placeholder="0.00" className="mt-2 w-full rounded-xl border border-[#ddd0c5] px-4 py-3 text-lg font-semibold outline-none focus:border-[#783747] sm:max-w-sm"/>
            </label>
          </section>

          <section className="rounded-2xl border border-[#eee4d8] bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div><span className="eyebrow">Category 2</span><h2 className="mt-1 text-xl font-bold">HUNPUI</h2></div>
              <span className="rounded-full bg-[#f3e9dc] px-3 py-1 text-xs font-bold text-[#552431]">Amount pakhat</span>
            </div>
            <p className="mt-2 text-sm text-[#777]">A hnuaia hunpui detail-te select rawh. Amount field pakhat chauh a ni.</p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {hunpuiCategories.map((item) => (
                <span key={item} className="flex min-h-12 items-center rounded-xl border border-[#e9dfd4] px-3 py-3 text-sm font-semibold text-[#555]">
                  {item}
                </span>
              ))}
            </div>
            <label className="mt-6 block text-sm font-semibold">HUNPUI Amount (₹)
              <input type="number" min="0" step="0.01" inputMode="decimal" value={hunpuiAmount} onChange={(e) => setHunpuiAmount(e.target.value)} placeholder="0.00" className="mt-2 w-full rounded-xl border border-[#ddd0c5] px-4 py-3 text-lg font-semibold outline-none focus:border-[#783747] sm:max-w-sm"/>
            </label>
          </section>

          <section className="rounded-2xl bg-[#252525] p-5 text-white shadow-sm sm:p-7">
            <div className="flex items-center gap-3"><Wallet className="text-[#d8b77a]" size={25}/><h2 className="text-lg font-bold">Contribution Summary</h2></div>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-3 text-white/75"><span>THAWHLAWMPUI</span><strong className="text-white">{money(thawhlawmpuiTotal)}</strong></div>
              <div className="flex justify-between gap-3 text-white/75"><span>HUNPUI</span><strong className="text-white">{money(hunpuiTotal)}</strong></div>
              <div className="border-t border-white/15 pt-4">
                <div className="flex items-center justify-between gap-3"><span className="font-bold">TOTAL CONTRIBUTION</span><strong className="text-2xl text-[#f0d18e]">{money(total)}</strong></div>
                <p className="mt-2 text-xs text-white/50">Total = THAWHLAWMPUI + HUNPUI</p>
              </div>
            </div>
          </section>

          <button type="submit" className="w-full rounded-full bg-[#783747] px-6 py-4 font-bold text-white shadow-sm transition hover:bg-[#552431]">Review Contribution</button>
        </form>

        {review && (
          <section className="mt-6 rounded-2xl border border-[#b9d8c0] bg-[#f2fbf4] p-5 sm:p-7">
            <div className="flex items-center gap-2 font-bold text-[#28633a]"><CheckCircle2 size={21}/> Contribution review</div>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-[#65816c]">Family / Member</dt><dd className="font-semibold text-[#244b30]">{familyName}</dd></div>
              <div><dt className="text-[#65816c]">Bialtu</dt><dd className="font-semibold text-[#244b30]">{bialtuOptions.find((x) => x.value === bialtu)?.label}</dd></div>
                            <div><dt className="text-[#65816c]">THAWHLAWMPUI amount</dt><dd className="font-semibold text-[#244b30]">{money(thawhlawmpuiTotal)}</dd></div>
                            <div><dt className="text-[#65816c]">HUNPUI amount</dt><dd className="font-semibold text-[#244b30]">{money(hunpuiTotal)}</dd></div>
              <div><dt className="text-[#65816c]">Total contribution</dt><dd className="font-semibold text-[#244b30]">{money(total)}</dd></div>
            </dl>
            <button type="button" onClick={() => setSubmitted(true)} className="mt-5 w-full rounded-full bg-[#28633a] px-5 py-3 font-bold text-white">Confirm demo submission</button>
            {submitted && <p className="mt-3 rounded-lg bg-white p-3 text-sm font-semibold text-[#28633a]">Demo only: submission confirm a ni. Database-ah la record lo va; payment verification/backend integration la awm lo.</p>}
          </section>
        )}
        <p className="mt-8 text-center text-xs leading-6 text-[#888]">BCM Salem Kohhran · Monthly PRZ prototype</p>
      </section>
    </main>
  );
}
