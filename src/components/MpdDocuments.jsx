"use client";

import { useState } from "react";
import config from "@/data/config.json";

export default function MpdDocuments({ documents }) {
  const [selected, setSelected] = useState(documents[0]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {documents.map((document) => (
          <article
            key={document.href}
            className={`bg-white border rounded-lg shadow-sm p-6 transition ${
              selected.href === document.href ? "border-blue-900 ring-2 ring-blue-100" : "border-gray-100"
            }`}
          >
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 rounded bg-red-50 text-red-700 flex items-center justify-center font-black text-sm shrink-0">
                PDF
              </span>
              <div>
                <h2 className={`text-lg sm:text-xl font-bold ${config.theme.textPrimary} mb-2`}>
                  {document.title}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {document.description}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-5">
              <button
                type="button"
                onClick={() => setSelected(document)}
                className={`${config.theme.primary} text-white px-5 py-3 rounded font-bold text-sm hover:opacity-90 transition`}
              >
                View
              </button>
              <a
                href={document.href}
                download
                className={`${config.theme.accent} text-blue-950 px-5 py-3 rounded font-bold text-sm hover:opacity-90 transition text-center`}
              >
                Download
              </a>
              <a
                href={document.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gray-200 text-gray-700 px-5 py-3 rounded font-bold text-sm hover:bg-gray-50 transition text-center"
              >
                Open
              </a>
            </div>
          </article>
        ))}
      </div>

      <article className="bg-white border border-gray-100 rounded-lg shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className={`text-lg sm:text-xl font-bold ${config.theme.textPrimary}`}>
            Preview: {selected.title}
          </h2>
        </div>
        <iframe
          src={selected.href}
          title={`${selected.title} PDF`}
          className="w-full h-[65vh] min-h-80"
        />
      </article>
    </div>
  );
}
