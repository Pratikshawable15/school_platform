import Link from "next/link";
import config from "@/data/config.json";

export default function PageHero({ title, subtitle, section, crumbs = [] }) {
  return (
    <section className={`${config.theme.primary} text-white`}>
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <nav className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/75 mb-5">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          {crumbs.map((crumb) => (
            <span key={crumb.href || crumb.label} className="flex items-center gap-2">
              <span>/</span>
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-white transition">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {section && (
          <p className={`${config.theme.accent} text-blue-950 inline-block px-3 py-1 rounded text-xs font-extrabold uppercase tracking-widest mb-4`}>
            {section}
          </p>
        )}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-normal mb-4 max-w-4xl leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/85 leading-relaxed max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
