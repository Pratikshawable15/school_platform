export default function WelcomeSection({ data, theme }) {
  // Utility to convert a Tailwind bg-* class to a border-* class
  const borderPrimary = theme.primary.replace('bg-', 'border-');

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div>
        <span className={`text-xs uppercase tracking-widest ${theme.textPrimary} font-extrabold block mb-2`}>
          {data.tagline}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6">{data.title}</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          {data.description}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={`border-l-4 border-yellow-500 pl-4`}>
            <h4 className="font-bold text-gray-900">Our Mission</h4>
            <p className="text-sm text-gray-500">{data.mission}</p>
          </div>
          <div className={`border-l-4 ${borderPrimary} pl-4`}>
            <h4 className="font-bold text-gray-900">Our Vision</h4>
            <p className="text-sm text-gray-500">{data.vision}</p>
          </div>
        </div>
      </div>
      <div className="relative">
        <img 
          src={data.image} 
          alt="School Environment" 
          className="rounded-2xl shadow-xl w-full object-cover h-64 sm:h-[350px]" 
        />
      </div>
    </section>
  );
}
