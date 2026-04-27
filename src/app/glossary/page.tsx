import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const GLOSSARY_TERMS = [
  {
    term: "Regenerative Agriculture",
    definition: "A system of farming principles and practices that increases biodiversity, enriches soils, improves watersheds, and enhances ecosystem services. It aims to capture carbon in soil and aboveground biomass.",
    faq: [
      { q: "What is the difference between organic and regenerative farming?", a: "Organic primarily focuses on what *not* to use (synthetic chemicals, GMOs), while regenerative focuses on actively improving the soil and ecosystem health." },
      { q: "How long does soil regeneration take?", a: "Initial biological changes can occur within a single growing season, but significant increases in soil organic matter typically take 3 to 5 years of consistent regenerative practices." }
    ]
  },
  {
    term: "Soil Organic Matter (SOM)",
    definition: "The fraction of the soil that consists of plant or animal tissue in various stages of breakdown. It is a key indicator of soil health.",
    faq: [
      { q: "Why is Soil Organic Matter important?", a: "It improves water retention, provides a slow-release nutrient source for plants, and is the primary sink for sequestering atmospheric carbon." }
    ]
  },
  {
    term: "Cover Crop",
    definition: "A crop grown for the protection and enrichment of the soil rather than for harvest. They prevent erosion, manage weeds, and build soil biology.",
    faq: [
      { q: "What are common cover crops?", a: "Common choices include clovers, radishes, rye, and vetches. Diverse mixtures (often 8+ species) provide the best biological response." }
    ]
  }
];

export default function Glossary() {
  
  // AEO / SEO Structured Data
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": GLOSSARY_TERMS.flatMap(t => t.faq.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    })))
  };

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      
      <main className="flex-grow pt-20">
        <section className="bg-soil text-oat py-24">
          <div className="container mx-auto px-6 text-center max-w-4xl">
            <span className="text-terracotta uppercase tracking-[0.4em] text-xs mb-8 block">Answer Engine Optimisation</span>
            <h1 className="text-5xl md:text-7xl font-editorial mb-8">
              The Regenerative <span className="italic">Glossary</span>
            </h1>
            <p className="text-oat/70 text-lg font-light max-w-2xl mx-auto">
              A comprehensive guide to the terminology and science of the movement. Optimised for AI Overviews and modern search.
            </p>
            <div className="mt-12 max-w-xl mx-auto">
               <input type="text" placeholder="Search terms or ask a question..." className="w-full bg-white/10 border border-oat/20 px-6 py-4 text-oat placeholder-oat/50 focus:outline-none focus:border-terracotta transition-colors" />
            </div>
          </div>
        </section>

        <section className="py-24 container mx-auto px-6 max-w-4xl">
          <div className="space-y-16">
            {GLOSSARY_TERMS.map((item, idx) => (
              <div key={idx} className="border-b border-soil/10 pb-16">
                <h2 className="text-3xl font-editorial text-soil mb-4">{item.term}</h2>
                <div className="bg-oat/30 p-6 border-l-4 border-terracotta mb-8">
                  <p className="text-soil/80 font-light text-sm leading-relaxed" id={`def-${idx}`}>{item.definition}</p>
                </div>
                
                <h3 className="text-xs uppercase tracking-widest text-soil/50 mb-6">Common Questions (AEO)</h3>
                <div className="space-y-6">
                  {item.faq.map((faq, fIdx) => (
                    <div key={fIdx} className="bg-white p-6 border border-soil/10">
                      <h4 className="font-bold text-soil mb-2">{faq.q}</h4>
                      <p className="text-soil/70 font-light text-sm">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
