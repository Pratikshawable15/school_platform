import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";
import PageHero from "@/components/PageHero";
import MpdDocuments from "@/components/MpdDocuments";

const documents = siteContent.mpdDocuments;

export const metadata = {
  title: `CBSE MPD | ${config.school.name}`,
  description: `Mandatory Public Disclosure for ${config.school.name}.`,
};

export default function MpdPage() {
  return (
    <>
      <PageHero
        section="CBSE Compliance"
        title="Mandatory Public Disclosure"
        subtitle="View and download the school's CBSE disclosure documents and information formats in one place."
        crumbs={[{ label: "CBSE MPD" }]}
      />
      <section className="max-w-7xl mx-auto px-4 py-12">
        <MpdDocuments documents={documents} />
      </section>
    </>
  );
}
