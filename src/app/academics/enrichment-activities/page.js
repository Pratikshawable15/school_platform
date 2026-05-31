import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";

export const metadata = {
  title: `Enrichment Activities | ${config.school.name}`,
  description: `Enrichment activities at ${config.school.name}.`,
};

const activities = siteContent.academics.enrichmentActivities;

export default function EnrichmentActivitiesPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="max-w-3xl mb-10">
        <span className={`text-xs uppercase tracking-widest ${config.theme.textPrimary} font-extrabold block mb-2`}>
          Academics
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          Enrichment Activities
        </h1>
        <p className="text-gray-600 leading-relaxed">
          Enrichment activities help students develop expression, teamwork,
          creativity, confidence, and leadership beyond textbooks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {activities.map((activity) => (
          <div key={activity} className="bg-white border border-gray-100 rounded-lg shadow-sm p-6">
            <h2 className={`text-lg font-bold ${config.theme.textPrimary}`}>
              {activity}
            </h2>
          </div>
        ))}
      </div>
    </section>
  );
}
