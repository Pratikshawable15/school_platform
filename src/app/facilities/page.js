import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";
import IconBadge from "@/components/IconBadge";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: `Facilities | ${config.school.name}`,
  description: `Facilities available at ${config.school.name}.`,
};

const facilities = siteContent.facilities;

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        section="Facilities"
        title="Campus Facilities"
        subtitle="Facilities that support academic learning, physical development, creativity, safety, and student comfort."
        crumbs={[{ label: "Facilities" }]}
      />
    <section className="max-w-7xl mx-auto px-4 py-14 md:py-18">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
        <div>
          <span className="section-kicker mb-3">Campus Life</span>
          <h2 className="text-3xl md:text-4xl font-black text-[#101828] leading-tight mb-5">
            Spaces planned for active, confident learning
          </h2>
          <p className="text-[#667085] leading-relaxed text-base md:text-lg">
            Our facilities support academic learning, physical development,
            creativity, safety, and the everyday comfort of students.
          </p>
        </div>
        <img
          src={config.homepage.welcome.image}
          alt="School facilities"
          className="w-full h-64 sm:h-[340px] object-cover rounded-sm shadow-2xl border-8 border-white"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {facilities.map((facility) => (
          <article
            key={facility.title}
            className="school-card rounded-sm p-6 transition border-t-4 border-t-[#f7b731]"
          >
            <div className="flex items-start gap-4 mb-4">
              <IconBadge label={facility.title}>{facility.title.slice(0, 2).toUpperCase()}</IconBadge>
              <h2 className="text-lg font-black text-[#08345f]">
                {facility.title}
              </h2>
            </div>
            <p className="text-sm text-[#667085] leading-relaxed">
              {facility.description}
            </p>
          </article>
        ))}
      </div>
    </section>
    </>
  );
}
