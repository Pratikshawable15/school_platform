import config from "@/data/config.json";
import galleryItems from "@/data/gallery.json";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: `Gallery | ${config.school.name}`,
  description: `Gallery and activities at ${config.school.name}.`,
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        section="Gallery"
        title="School Gallery"
        subtitle={`A glimpse of learning, activities, events, and student life at ${config.school.name}.`}
        crumbs={[{ label: "Gallery" }]}
      />

    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-blue-50 border border-blue-100 rounded-lg p-5 mb-8">
        <p className="text-sm text-blue-950 font-semibold">
          Real school photos can be placed in public/gallery and listed in src/data/gallery.json using paths like /gallery/annual-day.jpg.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {galleryItems.map((item) => (
          <article
            key={item.title}
            className="bg-white border border-gray-100 rounded-lg shadow-sm overflow-hidden"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h2 className={`text-lg font-bold ${config.theme.textPrimary}`}>
                {item.title}
              </h2>
            </div>
          </article>
        ))}
      </div>
    </section>
    </>
  );
}
