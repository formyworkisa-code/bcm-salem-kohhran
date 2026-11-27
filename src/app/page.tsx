"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight, BookOpen, CalendarDays, Church, Download,
  FileText, Images, Mail, Menu, X, Users, Wallet
} from "lucide-react";

const links = [
  { title: "Kohhran Chanchin", detail: "Kan kohhran chanchin leh dinhmun", href: "/kohhran-chanchin", icon: Church },
  { title: "Committees", detail: "Committee leh rawngbawltute", href: "/committees", icon: Users },
  { title: "Fellowships", detail: "Fellowship hrang hrangte", href: "/fellowships", icon: Users },
  { title: "Gallery", detail: "Kohhran hun leh thil thlengte", href: "/gallery", icon: Images },
  { title: "Chanchinbu", detail: "Kohhran chanchinbu leh newsletter", href: "/chanchinbu", icon: FileText },
  { title: "Downloads", detail: "Form leh document-te", href: "/downloads", icon: Download },
  { title: "Inbiakpawhna", detail: "Kan rawn biak theihna", href: "/inbiakpawhna", icon: Mail },
  { title: "Explore More", detail: "Information dangte", href: "/explore-more", icon: BookOpen }
];

const notices = [
  { date: "NOTICE", title: "Kohhran hriattirna thar chu hetah hian dah a ni ang.", category: "General" },
  { date: "PROGRAMME", title: "Kohhran programme leh hunbi pawimawhte.", category: "Church" },
  { date: "UPDATE", title: "Hriattirna thar leh update-te chu admin-in a update ang.", category: "Update" }
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main>
      <header className="sticky top-0 z-50 border-b border-[#eee4d8] bg-white/95 backdrop-blur">
        <div className="container flex min-h-[72px] items-center justify-between gap-3 sm:min-h-[82px] sm:gap-5">
          <a href="#" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Image src="/images/bcm-logo.png" alt="Baptist Church of Mizoram logo" width={62} height={62} className="h-[48px] w-[48px] object-contain sm:h-[58px] sm:w-[58px]" priority />
            <span className="leading-tight">
              <strong className="block whitespace-nowrap text-sm tracking-[.06em] sm:text-[1.05rem] sm:tracking-[.08em]">BCM SALEM</strong>
              <span className="text-[10px] tracking-[.22em] text-[#552431] sm:text-xs sm:tracking-[.28em]">K O H H R A N</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex">
            <a href="/kohhran-chanchin" className="hover:text-[#a47b2c]">Kohhran Chanchin</a>
            <a href="/committees" className="hover:text-[#a47b2c]">Committees</a>
            <a href="/fellowships" className="hover:text-[#a47b2c]">Fellowships</a>
            <a href="/gallery" className="hover:text-[#a47b2c]">Gallery</a>
            <a href="/chanchinbu" className="hover:text-[#a47b2c]">Chanchinbu</a>
            <a href="/inbiakpawhna" className="hover:text-[#a47b2c]">Inbiakpawhna</a>
          </nav>
          <a href="/prz" className="hidden rounded-full bg-[#783747] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#552431] md:inline-flex">
            PRZ Contribution <ArrowRight size={16} className="ml-2" />
          </a>
          <button
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="rounded-lg border border-[#eee4d8] p-2 text-[#252525] lg:hidden"
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <nav className="border-t border-[#eee4d8] bg-white px-5 py-3 shadow-lg lg:hidden">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1">
              {[
                ["Kohhran Chanchin", "/kohhran-chanchin"],
                ["Committees", "/committees"],
                ["Fellowships", "/fellowships"],
                ["Gallery", "/gallery"],
                ["Chanchinbu", "/chanchinbu"],
                ["Downloads", "/downloads"],
                ["Inbiakpawhna", "/inbiakpawhna"],
                ["PRZ Contribution", "#prz"]
              ].map(([label, href]) => (
                <a key={label} href={href} onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold text-[#343434] hover:bg-[#f3e9dc] hover:text-[#552431]">
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
        <div className="gold-line" />
      </header>

      <section className="relative isolate min-h-[570px] overflow-hidden bg-[#171717] sm:min-h-[570px]">
        <Image src="/images/salem-church.png" alt="BCM Salem Kohhran church building" fill priority sizes="100vw" className="object-cover object-[52%_center] sm:object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10 max-sm:bg-gradient-to-t max-sm:from-black/80 max-sm:via-black/45 max-sm:to-black/10" />
        <div className="container relative flex min-h-[570px] items-center py-16 sm:py-20 max-sm:min-h-[590px] max-sm:items-end max-sm:pb-14">
          <div className="max-w-2xl text-white">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.24em] text-[#e0c18a]">Baptist Church of Mizoram</p>
            <h1 className="font-serif text-[2.75rem] font-bold leading-[1.04] sm:text-6xl">BCM Salem<br />Kohhran</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/90 sm:mt-6 sm:text-lg sm:leading-8">
              Pathian thu leh kohhran nun kawngah kan inzawm ho. BCM Salem Kohhran digital platform-ah kan lo lawm a che.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 sm:mt-9">
              <a href="#about" className="inline-flex items-center rounded-full bg-[#783747] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#552431] sm:px-7 sm:py-3.5 sm:text-base">Kohhran chanchin <ArrowRight className="ml-2" size={17} /></a>
              <a href="/prz" className="inline-flex items-center rounded-full border border-white/75 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#252525] sm:px-7 sm:py-3.5 sm:text-base">PRZ Contribution</a>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-14 sm:py-20" id="about">
        <div className="mx-auto mb-11 max-w-2xl text-center">
          <p className="eyebrow">BCM Salem Kohhran</p>
          <h2 className="section-title">Kohhran thil pawimawhte</h2>
          <p className="text-sm leading-7 text-[#6f6f6f]">Kohhran chanchin, committee, fellowship leh resource-te chu hetah hian awlsam taka i hmuh theih ang.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {links.map(({ title, detail, href, icon: Icon }) => (
            <a key={title} href={href} className="group rounded-2xl border border-[#eee4d8] bg-white p-4 shadow-[0_8px_30px_rgba(30,25,15,.04)] sm:p-6 transition hover:-translate-y-1 hover:border-[#c6a6a0] hover:shadow-lg">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3e9dc] text-[#783747] sm:mb-5 sm:h-12 sm:w-12"><Icon size={21} /></span>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 min-h-10 text-xs leading-5 text-[#777] sm:text-sm sm:leading-6">{detail}</p>
              <span className="mt-4 inline-flex items-center text-sm font-bold text-[#783747]">More <ArrowRight size={15} className="ml-1 transition group-hover:translate-x-1" /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#fbf7f1] py-14 sm:py-20">
        <div className="container grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="eyebrow">Latest updates</p>
            <h2 className="section-title">Latest Notices</h2>
            <div className="mt-7 divide-y divide-[#e8dbcf] rounded-2xl border border-[#e8dbcf] bg-white px-6">
              {notices.map((notice) => (
                <article key={notice.title} className="flex gap-5 py-5">
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#f3e9dc] text-[9px] font-extrabold tracking-wider text-[#783747]"><CalendarDays size={18} className="mb-1" />{notice.date}</div>
                  <div><span className="text-xs font-bold uppercase tracking-wider text-[#783747]">{notice.category}</span><h3 className="mt-1 font-semibold leading-6">{notice.title}</h3></div>
                </article>
              ))}
            </div>
          </div>
          <div id="newsletter">
            <p className="eyebrow">Weekly publication</p>
            <h2 className="section-title">Weekly Newsletter</h2>
            <div className="mt-7 rounded-2xl bg-[#252525] p-8 text-white">
              <FileText size={34} className="text-[#d8b77a]" />
              <h3 className="mt-5 font-serif text-2xl font-bold">Kohhran Chanchinbu</h3>
              <p className="mt-3 text-sm leading-7 text-white/70">Weekly newsletter leh kohhran thuchhuahte PDF format-ah hetah hian dah theih a ni ang.</p>
              <span className="mt-6 inline-flex items-center rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white/80">PDF download – coming soon <Download size={15} className="ml-2" /></span>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-14 sm:py-20" id="directories">
        <div className="text-center">
          <p className="eyebrow">Kohhran dinhmun</p>
          <h2 className="section-title">Kohhran Dinhmun Tlangpui</h2>
          <p className="mx-auto max-w-xl text-sm leading-7 text-[#777]">Kohhran member statistics-te chu authorised admin-in a update theihna tur siam a ni ang.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {["Member", "Mipa", "Hmeichhia", "Dan zawh kim"].map((label) => (
            <div key={label} className="rounded-2xl border border-[#eee4d8] p-7 text-center">
              <Users className="mx-auto text-[#783747]" size={25} />
              <p className="mt-4 text-3xl font-bold text-[#252525]">—</p>
              <p className="mt-1 text-sm font-semibold text-[#777]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#252525] py-12 text-white sm:py-16" id="prz">
        <div className="container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow !text-[#d8b77a]">Digital contribution</p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Pathian Ram Zauna (PRZ)</h2>
            <p className="mt-4 leading-7 text-white/70">PRZ contribution digital-a thehluhna tur system. Thawhlawmpui leh Hunpui amount pahnih chauh chhiar telin total a calculate ang.</p>
          </div>
          <a href="#contact" className="inline-flex shrink-0 items-center rounded-full bg-[#783747] px-7 py-4 font-bold text-white hover:bg-[#552431]">PRZ system <Wallet size={17} className="ml-2" /></a>
        </div>
      </section>

      <footer className="bg-[#171717] py-10 text-white sm:py-14" id="contact">
        <div className="container grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/images/bcm-logo.png" alt="BCM logo" width={55} height={55} className="h-14 w-14 object-contain" />
              <div><strong className="block tracking-wider">BCM SALEM</strong><span className="text-xs tracking-[.25em] text-[#d6b45b]">KOHHRAN</span></div>
            </div>
            <p className="mt-5 text-sm leading-6 text-white/60">Maintained by Information & Publicity Committee.</p>
          </div>
          <div><h3 className="font-bold text-[#d8b77a]">Kohhran Portal</h3><ul className="mt-4 space-y-3 text-sm text-white/65"><li><a href="#about">Kohhran Chanchin</a></li><li><a href="#directories">Committees</a></li><li><a href="#directories">Fellowships</a></li></ul></div>
          <div id="downloads"><h3 className="font-bold text-[#d8b77a]">Resources</h3><ul className="mt-4 space-y-3 text-sm text-white/65"><li><a href="#newsletter">Newsletter</a></li><li><a href="#downloads">Downloads</a></li><li><a href="#gallery">Gallery</a></li></ul></div>
          <div><h3 className="font-bold text-[#d8b77a]">Inbiakpawhna</h3><p className="mt-4 text-sm leading-6 text-white/65">Official contact details leh address chu a hnuah dah belh tur.</p></div>
        </div>
        <div className="container mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/40">© {new Date().getFullYear()} BCM Salem Kohhran. All rights reserved.</div>
      </footer>
    </main>
  );
}
