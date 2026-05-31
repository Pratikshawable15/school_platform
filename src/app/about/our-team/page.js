import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";

export const metadata = {
  title: `Our Team | ${config.school.name}`,
  description: `Team and faculty at ${config.school.name}.`,
};

const teamGroups = siteContent.about.teamGroups;

export default function OurTeamPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="max-w-3xl mb-10">
        <span className={`text-xs uppercase tracking-widest ${config.theme.textPrimary} font-extrabold block mb-2`}>
          About Us
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          Our Team
        </h1>
        <p className="text-gray-600 leading-relaxed">
          Our team brings together academic leadership, experienced educators,
          and support staff who work together for every child&apos;s growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {teamGroups.map((group) => (
          <article key={group.title} className="bg-white border border-gray-100 rounded-lg shadow-sm p-6">
            <h2 className={`text-xl font-bold ${config.theme.textPrimary} mb-3`}>
              {group.title}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {group.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
