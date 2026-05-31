import config from "@/data/config.json";

export const metadata = {
  title: `Principal Desk | ${config.school.name}`,
  description: `Message from the principal of ${config.school.name}.`,
};

export default function PrincipalDeskPage() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-16">
      <span className={`text-xs uppercase tracking-widest ${config.theme.textPrimary} font-extrabold block mb-2`}>
        About Us
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-8">
        Principal Desk
      </h1>

      <article className="bg-white border border-gray-100 rounded-lg shadow-sm p-6 sm:p-8 md:p-10">
        <p className="text-gray-600 leading-relaxed mb-5">
          Welcome to {config.school.name}. Our school is committed to creating a
          balanced learning environment where curiosity, discipline, compassion,
          and confidence grow together.
        </p>
        <p className="text-gray-600 leading-relaxed mb-5">
          We believe education must prepare students not only for examinations,
          but also for life. Our teachers work to build strong foundations,
          encourage creative thinking, and guide every learner with care.
        </p>
        <p className="text-gray-900 font-bold">Principal</p>
        <p className="text-sm text-gray-500">{config.school.name}</p>
      </article>
    </section>
  );
}
