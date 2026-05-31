import config from "@/data/config.json";

export const metadata = {
  title: `Alumni Association | ${config.school.name}`,
  description: `Alumni association of ${config.school.name}.`,
};

export default function AlumniAssociationPage() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-16">
      <span className={`text-xs uppercase tracking-widest ${config.theme.textPrimary} font-extrabold block mb-2`}>
        Academics
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-8">
        Alumni Association
      </h1>

      <article className="bg-white border border-gray-100 rounded-lg shadow-sm p-6 sm:p-8 md:p-10">
        <p className="text-gray-600 leading-relaxed mb-5">
          The alumni association keeps former students connected with the school
          and creates opportunities for mentorship, celebration, and community
          contribution.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Alumni interactions help current students learn from real experiences
          and stay inspired by the achievements of those who studied before
          them.
        </p>
      </article>
    </section>
  );
}
