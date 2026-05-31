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
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="max-w-3xl mb-10">
        <span className={`text-xs uppercase tracking-widest ${config.theme.textPrimary} font-extrabold block mb-2`}>
          Academics
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          Academic Programs
        </h1>
        <p className="text-gray-600 leading-relaxed">
          Our academic framework combines structured curriculum, supportive
          services, learning resources, enrichment opportunities, and a culture
          of achievement.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {academicLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="bg-white border border-gray-100 rounded-lg shadow-sm p-6 hover:shadow-md transition"
          >
            <h2 className={`text-xl font-bold ${config.theme.textPrimary} mb-2`}>
              {item.label}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {item.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
