"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import config from "@/data/config.json";
import siteContent from "@/data/siteContent.json";

const { aboutLinks, academicLinks } = siteContent.navigation;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const headerRef = useRef(null);

  const closeMenus = () => {
    setMenuOpen(false);
    setAboutOpen(false);
    setAcademicsOpen(false);
  };

  const toggleAbout = () => {
    setAboutOpen((open) => !open);
    setAcademicsOpen(false);
  };

  const toggleAcademics = () => {
    setAcademicsOpen((open) => !open);
    setAboutOpen(false);
  };

  const toggleMobileMenu = () => {
    setMenuOpen((open) => !open);
    setAboutOpen(false);
    setAcademicsOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        closeMenus();
      }
    };

    const handleScroll = () => {
      closeMenus();
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-50">
      <div className="bg-[#08345f] text-white text-xs px-4">
        <div className="max-w-7xl mx-auto py-2 flex flex-col items-start gap-2 sm:flex-row sm:justify-between sm:items-center">
        <div className="flex flex-col gap-1 sm:flex-row sm:gap-5">
          <span>
            <strong>Affiliation No:</strong> {config.school.affiliation_id}
          </span>
          <span>
            <strong>Contact:</strong> {config.contact.phone}
          </span>
        </div>
        <Link
          href="/admission"
          onClick={closeMenus}
          className="bg-[#f7b731] hover:bg-[#ffd05b] text-[#08213c] font-black px-4 py-1.5 rounded-sm transition uppercase tracking-wide"
        >
          Admission Open
        </Link>
        </div>
      </div>

      <nav className="bg-white/95 shadow-[0_10px_30px_rgba(8,52,95,0.12)] backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center gap-3">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3"
            onClick={closeMenus}
          >
            <div
              className="w-11 h-11 sm:w-14 sm:h-14 bg-[#08345f] rounded-sm flex items-center justify-center text-white font-black text-lg sm:text-2xl shrink-0 border-b-4 border-[#f7b731]"
            >
              {config.school.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <span
                className="font-black text-base sm:text-xl text-[#08345f] block tracking-tight leading-tight"
              >
                {config.school.name}
              </span>
              <span className="text-[10px] sm:text-xs text-[#c83c32] block uppercase tracking-wider leading-snug font-bold">
                {config.school.tagline}
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-3 xl:gap-5 font-bold text-gray-700 text-sm ml-auto">
            <Link href="/" onClick={closeMenus} className="hover:text-[#0d5a9b] transition">
              Home
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={toggleAbout}
                className="hover:text-[#0d5a9b] transition flex items-center gap-1"
              >
                About Us
                <span className="text-xs">{aboutOpen ? "^" : "v"}</span>
              </button>

              {aboutOpen && (
                <div className="absolute top-8 left-0 bg-white shadow-xl rounded-sm py-2 w-60 z-50 border border-[#e7dfd2]">
                  {aboutLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenus}
                      className="block px-4 py-2 hover:bg-[#f7f4ee] hover:text-[#0d5a9b]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={toggleAcademics}
                className="hover:text-[#0d5a9b] transition flex items-center gap-1"
              >
                Academics
                <span className="text-xs">{academicsOpen ? "^" : "v"}</span>
              </button>

              {academicsOpen && (
                <div className="absolute top-8 left-0 bg-white shadow-xl rounded-sm py-2 w-64 z-50 border border-[#e7dfd2]">
                  {academicLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenus}
                      className="block px-4 py-2 hover:bg-[#f7f4ee] hover:text-[#0d5a9b]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/facilities" onClick={closeMenus} className="hover:text-[#0d5a9b] transition">
              Facilities
            </Link>

            <Link href="/committees" onClick={closeMenus} className="hover:text-[#0d5a9b] transition">
              Committees
            </Link>

            <Link href="/gallery" onClick={closeMenus} className="hover:text-[#0d5a9b] transition">
              Gallery
            </Link>

            <Link href="/admission" onClick={closeMenus} className="hover:text-[#0d5a9b] transition">
              Admission
            </Link>

            <Link href="/mpd" onClick={closeMenus} className="hover:text-red-700 text-red-600 transition">
              CBSE MPD
            </Link>

            <Link href="/contact" onClick={closeMenus} className="hover:text-[#0d5a9b] transition">
              Contact
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden shrink-0 text-sm font-black border border-[#e7dfd2] rounded-sm px-3 py-2 leading-none text-[#08345f]"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu"
          >
            Menu
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white shadow-md px-4 py-4 space-y-4 font-bold text-gray-700 border-t border-[#e7dfd2]">
            <Link href="/" className="block" onClick={closeMenus}>
              Home
            </Link>

            <div>
              <button
                type="button"
                onClick={toggleAbout}
                className="hover:text-[#0d5a9b] transition flex items-center gap-1"
              >
                About Us
                <span>{aboutOpen ? "^" : "v"}</span>
              </button>

              {aboutOpen && (
                <div className="mt-2 bg-[#f7f4ee] rounded-sm py-3 w-full">
                  {aboutLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 hover:bg-white"
                      onClick={closeMenus}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={toggleAcademics}
                className="hover:text-[#0d5a9b] transition flex items-center gap-1"
              >
                Academics
                <span>{academicsOpen ? "^" : "v"}</span>
              </button>

              {academicsOpen && (
                <div className="mt-2 bg-[#f7f4ee] rounded-sm py-3 w-full">
                  {academicLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 hover:bg-white"
                      onClick={closeMenus}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/facilities" className="block" onClick={closeMenus}>
              Facilities
            </Link>

            <Link href="/committees" className="block" onClick={closeMenus}>
              Committees
            </Link>

            <Link href="/gallery" className="block" onClick={closeMenus}>
              Gallery
            </Link>

            <Link href="/admission" className="block" onClick={closeMenus}>
              Admission
            </Link>

            <Link href="/mpd" className="block text-red-600" onClick={closeMenus}>
              CBSE MPD
            </Link>

            <Link href="/contact" className="block" onClick={closeMenus}>
              Contact
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
