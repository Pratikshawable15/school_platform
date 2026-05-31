import Link from "next/link";
import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";

const aboutLinks = siteContent.navigation.aboutLinks;

export const metadata = {
  title: `About Us | ${config.school.name}`,
  description: `Learn more about ${config.school.name}.`,
};

export default function AboutPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-8 items-end mb-11">
        <div className="max-w-3xl">
        <span className="section-kicker mb-3">
          About Us
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#101828] mb-4 leading-tight">
          {config.school.name}
        </h1>
        <p className="text-[#667085] leading-relaxed text-base md:text-lg">
          {config.school.tagline}. Explore our mission, leadership, campus,
          collaborations, and the people behind our learning community.
        </p>
      </div>
        <div className="bg-[#08345f] text-white rounded-sm p-6 border-b-4 border-[#f7b731]">
          <p className="text-xs font-black uppercase tracking-widest text-[#ffd05b] mb-2">School Profile</p>
          <p className="text-sm leading-relaxed text-white/82">
            Affiliation No: {config.school.affiliation_id}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {aboutLinks.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            className="school-card rounded-sm p-6 transition border-t-4 border-t-[#f7b731]"
          >
            <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-sm bg-[#f7f4ee] text-[#c83c32] font-black">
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
