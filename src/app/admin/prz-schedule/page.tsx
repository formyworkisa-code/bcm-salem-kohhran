"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, CalendarClock, Info } from "lucide-react";

export default function PRZSchedulePage() {
  const [openDay, setOpenDay] = useState("1");
  const [closeDay, setCloseDay] = useState("last");
  const [openTime, setOpenTime] = useState("00:00");
  const [closeTime, setCloseTime] = useState("23:59");
  const [saved, setSaved] = useState(false);

  return (
    <main className="min-h-screen bg-[#fbf7f1]">
      <header className="border-b border-[#eee4d8] bg-white"><div className="container flex min-h-[72px] items-center justify-between"><strong>BCM SALEM · ADMIN</strong><Link href="/" className="inline-flex items-center gap-2 text-sm text-[#552431]"><ArrowLeft size={16}/> Homepage</Link></div></header>
      <section className="container max-w-2xl py-12">
        <p className="eyebrow">Admin configuration · prototype</p>
        <h1 className="section-title">PRZ Monthly Schedule</h1>
        <p className="text-sm leading-7 text-[#777]">Thla tin automatic opening leh closing hun set theihna tur design preview.</p>
        <div className="mt-7 rounded-2xl border border-[#e5d7c8] bg-[#fffaf0] p-4 text-sm leading-6 text-[#6c5426]"><Info className="mr-2 inline" size={17}/> Schedule hi database/backend scheduler-ah la save lo. Production-ah server-side monthly scheduler leh audit log siam ngei tur a ni.</div>
        <div className="mt-6 space-y-5 rounded-2xl border border-[#eee4d8] bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 font-bold"><CalendarClock className="text-[#783747]"/> Monthly recurring schedule</div>
          <label className="block text-sm font-semibold">Opening day
            <select value={openDay} onChange={e=>{setOpenDay(e.target.value);setSaved(false)}} className="mt-2 w-full rounded-xl border border-[#ddd0c5] bg-white px-4 py-3 font-normal"><option value="1">1st day of every month</option><option value="5">5th day of every month</option><option value="10">10th day of every month</option><option value="15">15th day of every month</option></select>
          </label>
          <label className="block text-sm font-semibold">Opening time
            <input type="time" value={openTime} onChange={e=>{setOpenTime(e.target.value);setSaved(false)}} className="mt-2 w-full rounded-xl border border-[#ddd0c5] px-4 py-3 font-normal"/>
          </label>
          <label className="block text-sm font-semibold">Closing day
            <select value={closeDay} onChange={e=>{setCloseDay(e.target.value);setSaved(false)}} className="mt-2 w-full rounded-xl border border-[#ddd0c5] bg-white px-4 py-3 font-normal"><option value="25">25th day of every month</option><option value="28">28th day of every month</option><option value="last">Last day of every month</option></select>
          </label>
          <label className="block text-sm font-semibold">Closing time
            <input type="time" value={closeTime} onChange={e=>{setCloseTime(e.target.value);setSaved(false)}} className="mt-2 w-full rounded-xl border border-[#ddd0c5] px-4 py-3 font-normal"/>
          </label>
          <button onClick={()=>setSaved(true)} className="w-full rounded-full bg-[#783747] px-5 py-3 font-bold text-white hover:bg-[#552431]">Preview schedule</button>
          {saved && <p className="rounded-xl bg-[#f2fbf4] p-4 text-sm leading-6 text-[#28633a]">Preview only: monthly opening {openDay} at {openTime}; closing {closeDay==="last"?"last day":closeDay+"th day"} at {closeTime}. Not saved to a live system.</p>}
        </div>
      </section>
    </main>
  );
}
