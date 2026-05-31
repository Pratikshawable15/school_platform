import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";

export const metadata = {
  title: `Collaborations | ${config.school.name}`,
  description: `Collaborations and enrichment programs at ${config.school.name}.`,
};

const collaborations = siteContent.about.collaborations;

export default function CollaborationsPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="max-w-3xl mb-10">
        <span className={`text-xs uppercase tracking-widest ${config.theme.textPrimary} font-extrabold block mb-2`}>
          About Us
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          Collaborations
        </h1>
        <p className="text-gray-600 leading-relaxed">
          We value collaborations that give students broader exposure and
          meaningful opportunities beyond the regular classroom.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {collaborations.map((item) => (
          <div key={item} className="bg-white border border-gray-100 rounded-lg shadow-sm p-6">
            <h2 className={`text-lg font-bold ${config.theme.textPrimary}`}>
              {item}
            </h2>
          </div>
        ))}
      </div>
    </section>
  );
}
