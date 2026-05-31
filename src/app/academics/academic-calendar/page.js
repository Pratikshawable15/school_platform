import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: `Academic Calendar | ${config.school.name}`,
  description: `Academic calendar, holidays, and events at ${config.school.name}.`,
};

const { holidays, events } = siteContent.academics;

export default function AcademicCalendarPage() {
  return (
    <>
      <PageHero
        section="Academics"
        title="Academic Calendar"
        subtitle="A planned academic year with holidays, events, assessments, and important school activities."
        crumbs={[{ label: "Academics", href: "/academics" }, { label: "Academic Calendar" }]}
      />
    <section className="max-w-7xl mx-auto px-4 py-12">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <article className="bg-white border border-gray-100 rounded-lg shadow-sm overflow-hidden">
          <div className={`${config.theme.primary} text-white px-6 py-4`}>
            <h2 className="text-xl font-extrabold">Holidays</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {holidays.map((holiday) => (
              <div key={`${holiday.date}-${holiday.title}`} className="grid grid-cols-1 gap-1 p-5 sm:grid-cols-3 sm:gap-4">
                <p className="font-bold text-gray-900">{holiday.date}</p>
                <p className="text-sm text-gray-500">{holiday.day}</p>
                <p className="text-sm font-semibold text-gray-700">{holiday.title}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="bg-white border border-gray-100 rounded-lg shadow-sm overflow-hidden">
          <div className={`${config.theme.accent} text-blue-950 px-6 py-4`}>
            <h2 className="text-xl font-extrabold">Events</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {events.map((event) => (
              <div key={`${event.month}-${event.title}`} className="grid grid-cols-1 gap-1 p-5 sm:grid-cols-3 sm:gap-4">
                <p className="font-bold text-gray-900">{event.month}</p>
                <p className="sm:col-span-2 text-sm font-semibold text-gray-700">
                  {event.title}
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
    </>
  );
}
