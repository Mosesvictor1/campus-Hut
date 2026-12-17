import React from "react";
import { Link } from "react-router-dom";

export type LegalBlock =
  | { p: string }
  | { ul: string[] }
  | { h: string }
  | { lines: string[] };

export interface LegalSection {
  title: string;
  blocks: LegalBlock[];
}

interface LegalDocumentProps {
  title: string;
  effectiveDate: string;
  lastUpdated: string;
  sections: LegalSection[];
}

// Renders **bold**, bare emails and the site URL as rich inline content.
const renderInline = (text: string): React.ReactNode[] =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-gray-800">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part
      .split(/(support@mycampushut\.com|https:\/\/mycampushut\.com)/g)
      .map((seg, j) => {
        if (seg === "support@mycampushut.com") {
          return (
            <a
              key={`${i}-${j}`}
              href="mailto:support@mycampushut.com"
              className="text-campusGreen-600 underline"
            >
              {seg}
            </a>
          );
        }
        if (seg === "https://mycampushut.com") {
          return (
            <a
              key={`${i}-${j}`}
              href={seg}
              className="text-campusGreen-600 underline"
            >
              {seg}
            </a>
          );
        }
        return <React.Fragment key={`${i}-${j}`}>{seg}</React.Fragment>;
      });
  });

const LegalDocument = ({
  title,
  effectiveDate,
  lastUpdated,
  sections,
}: LegalDocumentProps) => (
  <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-24 pb-8 px-1 sm:pt-28 sm:pb-12 sm:px-4">
    <div className="w-full max-w-full sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl flex flex-col">
      <nav className="mb-4 sm:mb-8">
        <Link
          to="/"
          className="inline-block text-campusGreen-700 hover:text-campusGreen-900 font-semibold text-base sm:text-lg transition-colors"
        >
          &larr; Back to Home
        </Link>
      </nav>
      <div className="bg-white border border-gray-200 rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 xl:p-16">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-center text-gray-900">
          {title}
        </h1>
        <p className="mb-8 sm:mb-12 text-gray-700 text-center text-sm sm:text-base">
          <strong>Effective Date:</strong> {effectiveDate}
          <span className="mx-2">|</span>
          <strong>Last Updated:</strong> {lastUpdated}
        </p>
        <div className="space-y-8 sm:space-y-10 text-gray-800 text-base sm:text-lg">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl sm:text-2xl font-bold mb-3 text-gray-900">
                {section.title}
              </h2>
              <div className="space-y-3 text-gray-600">
                {section.blocks.map((block, i) => {
                  if ("p" in block) {
                    return <p key={i}>{renderInline(block.p)}</p>;
                  }
                  if ("h" in block) {
                    return (
                      <h3
                        key={i}
                        className="text-lg sm:text-xl font-semibold text-gray-800 pt-2"
                      >
                        {block.h}
                      </h3>
                    );
                  }
                  if ("ul" in block) {
                    return (
                      <ul key={i} className="list-disc ml-6 space-y-1">
                        {block.ul.map((item, j) => (
                          <li key={j}>{renderInline(item)}</li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={i}>
                      {block.lines.map((line, j) => (
                        <React.Fragment key={j}>
                          {j > 0 && <br />}
                          {renderInline(line)}
                        </React.Fragment>
                      ))}
                    </p>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default LegalDocument;
