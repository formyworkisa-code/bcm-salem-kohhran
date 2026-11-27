import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Church, Download, FileText, Images, Mail, Users } from "lucide-react";

type PageKey = "kohhran-chanchin" | "committees" | "fellowships" | "gallery" | "chanchinbu" | "downloads" | "inbiakpawhna" | "explore-more";

const pageData: Record<PageKey, {
  title: string; eyebrow: string; intro: string; icon: typeof Church;
  sections: { title: string; body: string; bullets?: string[] }[];
}> = {
  "kohhran-chanchin": {
    title: "Kohhran Chanchin", eyebrow: "About BCM Salem", icon: Church,
    intro: "BCM Salem Kohhran chanchin, kan hmalakna leh kohhran nun chungchangte hriat theihna tur.",
    sections: [
      { title: "Kan Kohhran", body: "BCM Salem Kohhran chanchin leh dinhmun tlangpui hi hetah dah a ni ang. Official history, kum leh thil pawimawh thlengte chu Kohhran hruaitute'n an pawm hnuah dah belh tur a ni." },
      { title: "Vision & Mission", body: "Kohhran vision, mission leh rawngbawlna tumte chu official wording hmangin dah tur a ni." },
      { title: "Kohhran Building", body: "BCM Salem Kohhran building leh hmunhma chanchin leh thlalak." }
    ]
  },
  "committees": {
    title: "Committees", eyebrow: "Kohhran Directory", icon: Users,
    intro: "Kohhran committee-te leh authorised rawngbawltute directory.",
    sections: [
      { title: "Kohhran Committee", body: "Committee hming, mawhphurhna leh term of service chu Kohhran-in a confirm hnuah hetah dah tur a ni." },
      { title: "Rawngbawltute", body: "Rawngbawltu-te hming leh mawhphurhna chu authorised administrator-in a update theih ang." },
      { title: "Directory Information", body: "Personal contact details leh private information chu public-ah dah mai loh tur a ni. Kohhran-in a pawm information chauh tarlan tur." }
    ]
  },
  "fellowships": {
    title: "Fellowships", eyebrow: "Kohhran Fellowship", icon: Users,
    intro: "BCM Salem Kohhran hnuaia fellowship hrang hrangte chanchin leh an rawngbawlna.",
    sections: [
      { title: "Fellowship-te", body: "Fellowship hming, an tum, member-te tana an programme leh hruaitute information chu hetah dah belh tur a ni." },
      { title: "Programme & Activities", body: "Fellowship programme, inkhawm hun leh special activity-te chu official announcement hmangin update tur." },
      { title: "Join & Contact", body: "Fellowship-ah tel duh member-te tana contact leh kaihhruaina dah tur." }
    ]
  },
  "gallery": {
    title: "Gallery", eyebrow: "Photos & Memories", icon: Images,
    intro: "BCM Salem Kohhran programme, inkhawm leh hun pawimawh thlalakte.",
    sections: [
      { title: "Kohhran Building", body: "Kohhran building leh hmunhma thlalak." },
      { title: "Kohhran Programme", body: "Inkhawm, lawmna, fellowship leh kohhran programme thlalak." },
      { title: "Historical Moments", body: "Kohhran chanchin kal tawh atanga thil pawimawh leh hun hlimawmte." }
    ]
  },
  "chanchinbu": {
    title: "Chanchinbu", eyebrow: "Weekly Newsletter", icon: FileText,
    intro: "BCM Salem Kohhran weekly newsletter leh chanchinbu digital format-a chhiar theihna.",
    sections: [
      { title: "Latest Newsletter", body: "Newsletter thar chu administrator-in PDF-ah a upload hnuah hetah a lang ang." },
      { title: "Previous Issues", body: "Chanchinbu issue hlui-te chu kum leh thla ang zelin dah khawm theih a ni ang." },
      { title: "Publication Notice", body: "Official newsletter chauh download leh share tur a ni." }
    ]
  },
  "downloads": {
    title: "Downloads", eyebrow: "Forms & Resources", icon: Download,
    intro: "Kohhran member-te tana form, document leh resource pawm tawhte download theihna.",
    sections: [
      { title: "Forms", body: "Kohhran-in a pawm form-te chu PDF emaw document format-ah dah tur." },
      { title: "Official Documents", body: "Member-te'n an mamawh document leh guideline pawm tawhte." },
      { title: "Resource Library", body: "Resource tinah hming, date leh version tarlan tur a ni." }
    ]
  },
  "inbiakpawhna": {
    title: "Inbiakpawhna", eyebrow: "Contact BCM Salem", icon: Mail,
    intro: "BCM Salem Kohhran thawnthu emaw zawhna emaw nei-te'n kan biak theihna.",
    sections: [
      { title: "Kohhran Address", body: "Official postal address chu Kohhran-in a confirm hnuah dah belh tur a ni." },
      { title: "Contact Details", body: "Official phone number leh email address chu authorised administrator-in a update ang." },
      { title: "Send an Enquiry", body: "Contact form leh enquiry management system chu backend leh email service kan connect hnuah a function ang." }
    ]
  },
  "explore-more": {
    title: "Explore More", eyebrow: "More from BCM Salem", icon: BookOpen,
    intro: "BCM Salem Kohhran digital platform-a information leh service dangte.",
    sections: [
      { title: "PRZ Digital Contribution", body: "Pathian Ram Zauna monthly contribution system-ah kal rawh." },
      { title: "Kohhran Resources", body: "Kohhran chanchinbu, downloads leh gallery-ah kal theih a ni." },
      { title: "Member Information", body: "Member portal leh authenticated services chu development phase dawtah dah belh tur." }
    ]
  }
};

const nav = [
  ["Kohhran Chanchin", "/kohhran-chanchin"], ["Committees", "/committees"],
  ["Fellowships", "/fellowships"], ["Gallery", "/gallery"],
  ["Chanchinbu", "/chanchinbu"], ["Downloads", "/downloads"],
  ["Inbiakpawhna", "/inbiakpawhna"], ["Explore More", "/explore-more"]
] as const;

export default function ContentPage({ page }: { page: PageKey }) {
  const data = pageData[page];
  const Icon = data.icon;
  return (
    <main className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 border-b border-[#eee4d8] bg-white/95 backdrop-blur">
        <div className="container flex min-h-[74px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/bcm-logo.png" alt="BCM logo" width={54} height={54} className="h-12 w-12 object-contain"/>
            <span><strong className="block text-sm tracking-wider">BCM SALEM</strong><span className="text-[10px] tracking-[.25em] text-[#552431]">K O H H R A N</span></span>
          </Link>
          <Link href="/prz" className="rounded-full bg-[#783747] px-4 py-2.5 text-xs font-bold text-white sm:px-5 sm:text-sm">PRZ Contribution</Link>
        </div>
        <div className="gold-line"/>
        <nav className="container hidden flex-wrap gap-x-6 gap-y-2 py-3 text-xs font-semibold text-[#444] lg:flex">
          {nav.map(([label, href]) => <Link key={href} href={href} className={href === `/${page}` ? "text-[#783747]" : "hover:text-[#783747]"}>{label}</Link>)}
        </nav>
      </header>

      <section className="bg-[#fbf7f1] py-12 sm:py-16">
        <div className="container">
          <Link href="/" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#552431]"><ArrowLeft size={16}/> Homepage</Link>
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#783747] shadow-sm"><Icon size={24}/></span>
            <div><p className="eyebrow">{data.eyebrow}</p><h1 className="section-title">{data.title}</h1><p className="max-w-2xl text-sm leading-7 text-[#666]">{data.intro}</p></div>
          </div>
        </div>
      </section>

      <section className="container grid gap-5 py-12 sm:grid-cols-2 lg:grid-cols-3 sm:py-16">
        {data.sections.map((section, index) => (
          <article key={section.title} className="rounded-2xl border border-[#eee4d8] bg-white p-6 shadow-[0_8px_30px_rgba(30,25,15,.04)]">
            <span className="mb-5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3e9dc] text-sm font-bold text-[#783747]">0{index + 1}</span>
            <h2 className="text-lg font-bold">{section.title}</h2>
            <p className="mt-3 text-sm leading-7 text-[#707070]">{section.body}</p>
          </article>
        ))}
      </section>

      <section className="container pb-16">
        <div className="rounded-2xl bg-[#252525] p-6 text-white sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
          <div><p className="eyebrow !text-[#d8b77a]">BCM Salem Kohhran</p><h2 className="mt-2 font-serif text-2xl font-bold">Pathian Ram Zauna (PRZ)</h2><p className="mt-2 text-sm leading-6 text-white/70">Monthly contribution digital system.</p></div>
          <Link href="/prz" className="mt-5 inline-flex items-center rounded-full bg-[#783747] px-5 py-3 text-sm font-bold text-white sm:mt-0">Go to PRZ <ArrowRight size={16} className="ml-2"/></Link>
        </div>
      </section>

      <footer className="bg-[#171717] py-9 text-white">
        <div className="container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3"><Image src="/images/bcm-logo.png" alt="BCM logo" width={42} height={42} className="h-10 w-10 object-contain"/><div><strong className="text-sm tracking-wider">BCM SALEM KOHHRAN</strong><p className="text-xs text-white/50">Maintained by Information & Publicity Committee</p></div></div>
          <Link href="/" className="text-sm font-semibold text-[#d8b77a]">Back to homepage</Link>
        </div>
      </footer>
    </main>
  );
}
