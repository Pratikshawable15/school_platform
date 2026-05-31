import Link from "next/link";
import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";

const academicLinks = siteContent.navigation.academicLinks;

export const metadata = {
  title: `Academics | ${config.school.name}`,
  description: `Academic programs and student support at ${config.school.name}.`,
};

export default function AcademicsPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-8 items-end mb-11">
        <div className="max-w-3xl">
        <span className="section-kicker mb-3">
          Academics
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#101828] mb-4 leading-tight">
          Academic Programs
        </h1>
        <p className="text-[#667085] leading-relaxed text-base md:text-lg">
          Our academic framework combines structured curriculum, supportive
          services, learning resources, enrichment opportunities, and a culture
          of achievement.
        </p>
      </div>
        <div className="bg-[#1d8a63] text-white rounded-sm p-6 border-b-4 border-[#f7b731]">
          <p className="text-xs font-black uppercase tracking-widest text-white/80 mb-2">Learning Focus</p>
          <p className="text-sm leading-relaxed text-white/88">
            Curriculum, resources, calendar, support, enrichment, and achievements in one place.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {academicLinks.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            className="school-card rounded-sm p-6 transition border-t-4 border-t-[#f7b731]"
          >
            <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-sm bg-[#08345f] text-white font-black">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 className="text-xl font-black text-[#08345f] mb-2">
              {item.label}
            </h2>
            <p className="text-sm text-[#667085] leading-relaxed">
              {item.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
