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
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
        <div>
          <p className="text-gray-600 leading-relaxed">
            Our facilities support academic learning, physical development,
            creativity, safety, and the everyday comfort of students.
          </p>
        </div>
        <img
          src={config.homepage.welcome.image}
          alt="School facilities"
          className="w-full h-64 sm:h-[340px] object-cover rounded-lg shadow-xl"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {facilities.map((facility) => (
          <article
            key={facility.title}
            className="bg-white border border-gray-100 rounded-lg shadow-sm p-6 hover:shadow-md transition"
          >
            <div className="flex items-start gap-4 mb-4">
              <IconBadge label={facility.title}>{facility.title.slice(0, 2).toUpperCase()}</IconBadge>
              <h2 className={`text-lg font-bold ${config.theme.textPrimary}`}>
                {facility.title}
              </h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              {facility.description}
            </p>
          </article>
        ))}
      </div>
    </section>
    </>
  );
}
