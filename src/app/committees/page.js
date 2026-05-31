import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: `Committees | ${config.school.name}`,
  description: `School committees and governance bodies at ${config.school.name}.`,
};

const committees = siteContent.committees;

export default function CommitteesPage() {
  return (
    <>
      <PageHero
        section="Governance"
        title="School Committees"
        subtitle="Committees that support transparency, student safety, parent participation, transport monitoring, and campus governance."
        crumbs={[{ label: "Committees" }]}
      />
    <section className="max-w-7xl mx-auto px-4 py-12">

      <div className="space-y-6">
        {committees.map((committee) => (
          <article
            key={committee.title}
            className="bg-white border border-gray-100 rounded-lg shadow-sm overflow-hidden"
          >
            <div className={`${config.theme.primary} text-white px-6 py-4`}>
              <h2 className="text-lg sm:text-xl font-extrabold">{committee.title}</h2>
            </div>
            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <h3 className="font-bold text-gray-900 mb-2">Purpose</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {committee.purpose}
                </p>
              </div>
              <div className="lg:col-span-2">
                <h3 className="font-bold text-gray-900 mb-3">Committee Members</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {committee.members.map((member) => (
                    <p
                      key={member}
                      className="bg-gray-50 rounded px-4 py-3 text-sm font-semibold text-gray-700"
                    >
                      {member}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
    </>
  );
}
