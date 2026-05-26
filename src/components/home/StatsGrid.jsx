export default function StatsGrid({ stats, theme }) {
  return (
    <section className="max-w-6xl mx-auto px-4 -mt-12 relative z-30 grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center">
          <h3 className={`text-3xl font-black ${theme.textPrimary} mb-1`}>
            {stat.value}
          </h3>
          <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">
            {stat.label}
          </p>
        </div>
      ))}
    </section>
  );
}