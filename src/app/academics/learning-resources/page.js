import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";

export const metadata = {
  title: `Learning Resources | ${config.school.name}`,
  description: `Learning resources at ${config.school.name}.`,
};

const resources = siteContent.academics.learningResources;

export default function LearningResourcesPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="max-w-3xl mb-10">
        <span className={`text-xs uppercase tracking-widest ${config.theme.textPrimary} font-extrabold block mb-2`}>
          Academics
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          Learning Resources
        </h1>
        <p className="text-gray-600 leading-relaxed">
          Students receive access to resources that make learning more engaging,
          practical, and independent.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {resources.map((resource) => (
          <article key={resource.title} className="bg-white border border-gray-100 rounded-lg shadow-sm p-6">
            <h2 className={`text-xl font-bold ${config.theme.textPrimary} mb-3`}>
              {resource.title}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {resource.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
