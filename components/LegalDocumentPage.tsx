import React from 'react';

interface LegalSection {
  heading: string;
  content: string[];
}

interface LegalDocumentPageProps {
  title: string;
  effectiveDate: string;
  sections: LegalSection[];
  onBackToHome: () => void;
}

const LegalDocumentPage: React.FC<LegalDocumentPageProps> = ({
  title,
  effectiveDate,
  sections,
  onBackToHome
}) => {
  return (
    <div className="min-h-screen bg-[#f6f3ee] text-gray-900">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <button
          onClick={onBackToHome}
          className="text-xs font-bold uppercase tracking-widest text-gray-600 hover:text-black transition border-b border-gray-300 pb-1 mb-8"
        >
          Back to Home
        </button>

        <header className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-serif text-gray-900 mb-4">{title}</h1>
          <p className="text-sm text-gray-600 uppercase tracking-widest">Effective Date: {effectiveDate}</p>
        </header>

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.heading} className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-serif text-gray-900 mb-4">{section.heading}</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                {section.content.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
};

export default LegalDocumentPage;
