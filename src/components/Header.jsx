import Link from 'next/link';
import config from '@/data/config.json';

export default function Header() {
  return (
    <>
      <div className={`${config.theme.primary} text-white text-xs py-2 px-4 flex justify-between items-center flex-wrap gap-2`}>
        <div>
          <span className="mr-4"><strong>Affiliation No:</strong> {config.school.affiliation_id}</span>
          <span><strong>Contact:</strong> {config.contact.phone}</span>
        </div>
        <div>
          <Link href="/admission" className={`${config.theme.accent} hover:opacity-90 text-blue-900 font-bold px-3 py-1 rounded transition`}>
            Admission Open
          </Link>
        </div>
      </div>

      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-3">
            <div className={`w-12 h-12 ${config.theme.primary} rounded-full flex items-center justify-center text-white font-bold text-xl`}>
              {config.school.name.charAt(0)}
            </div>
            <div>
              <span className={`font-extrabold text-xl ${config.theme.textPrimary} block tracking-tight`}>
                {config.school.name}
              </span>
              <span className="text-xs text-gray-500 block uppercase tracking-wider">
                {config.school.tagline}
              </span>
            </div>
          </Link>
          
          <div className="hidden md:flex space-x-6 font-semibold text-gray-700 text-sm">
            <Link href="/" className={`hover:${config.theme.textPrimary} transition`}>Home</Link>
            <Link href="/about" className={`hover:${config.theme.textPrimary} transition`}>About Us</Link>
            <Link href="/academics" className={`hover:${config.theme.textPrimary} transition`}>Academics</Link>
            <Link href="/mpd" className="hover:text-red-700 text-red-600 transition">CBSE MPD</Link>
            <Link href="/contact" className={`hover:${config.theme.textPrimary} transition`}>Contact</Link>
          </div>
        </div>
      </nav>
    </>
  );
}