import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Metadata } from "next";

// This would typically come from a CMS or Database (Sanity/Supabase)
const getFarmData = (slug: string) => ({
  slug,
  name: slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
  county: "Yorkshire",
  acreage: "1,200 Acres",
  produce: ["Heritage Grains", "Cover Crops", "Pasture Meat"],
  certifications: ["Regenerative Organic", "B-Corp"],
  heroImage: "https://images.unsplash.com/photo-1594488311317-062e783459c3?auto=format&fit=crop&q=80&w=2560",
  story: "Founded on the principle that agriculture must heal rather than extract, our farm has transitioned 1,200 acres of degraded arable land back into a thriving ecosystem. Over the past decade, we've focused on re-establishing the fungal networks in our soil through zero-till practices and diverse cover cropping. The return of wildlife has been staggering; we now host breeding pairs of turtle doves and nightingales.",
  stats: {
    carbon: "1,200 tons/yr",
    organicMatter: "4.5% to 8.2%",
    biodiversity: "+240% species",
  }
});

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const farm = getFarmData(resolvedParams.slug);
  return {
    title: `${farm.name} — Regenerative Farm in ${farm.county} | Soilcraft`,
    description: `Discover ${farm.name}, a certified regenerative farm in ${farm.county} offering ${farm.produce.join(', ')}.`
  };
}

export default async function FarmProfile({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const farm = getFarmData(resolvedParams.slug);

  // Structured Data (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Farm"],
    "name": farm.name,
    "image": farm.heroImage,
    "description": farm.story,
    "address": {
      "@type": "PostalAddress",
      "addressRegion": farm.county,
      "addressCountry": "UK"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "89"
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      
      <main className="flex-grow">
        {/* Cinematic Hero */}
        <section className="relative h-[70vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-t from-soil via-soil/50 to-transparent z-10" />
            <img 
              src={farm.heroImage} 
              alt={farm.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="relative z-20 container mx-auto px-6 pb-20 text-oat">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <div className="flex flex-wrap gap-3 mb-6">
                  {farm.certifications.map(cert => (
                    <span key={cert} className="px-3 py-1 bg-oat/20 backdrop-blur-md border border-oat/30 text-[10px] uppercase tracking-widest">
                      {cert}
                    </span>
                  ))}
                  <span className="px-3 py-1 bg-transparent border border-oat/30 text-[10px] uppercase tracking-widest">
                    {farm.county}, UK
                  </span>
                </div>
                <h1 className="text-5xl md:text-7xl font-editorial mb-4">{farm.name}</h1>
                <p className="text-xl font-light text-oat/80">{farm.acreage} of active restoration.</p>
              </div>
              <div className="flex gap-4">
                <button className="px-8 py-4 bg-terracotta text-oat text-xs uppercase tracking-widest hover:bg-white hover:text-soil transition-colors">
                  Visit Farm Shop
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-24 container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Column: Story & Details */}
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-editorial text-soil mb-8">The Farmer's Story</h2>
              <div className="prose prose-lg prose-stone max-w-none text-soil/80 font-light leading-relaxed mb-16">
                <p>{farm.story}</p>
                <p>Today, we integrate livestock mob-grazing into our arable rotation. The cattle trample organic matter back into the soil profile, naturally fertilizing the ground and breaking the disease cycles that traditional farming relies on chemicals to manage.</p>
              </div>

              {/* Video Embed Placeholder */}
              <div className="aspect-video bg-soil/5 relative mb-16 flex items-center justify-center group cursor-pointer border border-soil/10">
                 <img src={farm.heroImage} className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply" alt="Video thumbnail" />
                 <div className="w-20 h-20 rounded-full bg-cream/90 backdrop-blur-md flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
                   <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[16px] border-l-soil border-b-[10px] border-b-transparent ml-2" />
                 </div>
              </div>

              {/* Soilcraft Explains (AEO) */}
              <div className="bg-white p-8 md:p-12 border border-soil/10">
                <h3 className="text-2xl font-editorial text-soil mb-6 border-b border-soil/10 pb-4">Soilcraft Explains</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-soil mb-2 text-sm">What does "Regenerative Organic" mean here?</h4>
                    <p className="text-soil/70 font-light text-sm leading-relaxed">It means the farm goes beyond simply not using synthetic chemicals (Organic). They actively rebuild soil health, increase biodiversity, and improve the water cycle through their practices.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-soil mb-2 text-sm">Why are cover crops important?</h4>
                    <p className="text-soil/70 font-light text-sm leading-relaxed">Cover crops ensure the soil is never left bare. Roots stay in the ground year-round, feeding the microbial life and preventing carbon from oxidizing into the atmosphere.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Stats & Produce */}
            <div className="lg:col-span-4 space-y-12">
              
              {/* Soil Health Stats */}
              <div className="bg-forest text-oat p-8">
                <h3 className="text-xs uppercase tracking-widest mb-8 opacity-70">Soil Health Impact</h3>
                <div className="space-y-6">
                  <div>
                    <div className="text-3xl font-editorial text-terracotta">{farm.stats.organicMatter}</div>
                    <div className="text-[10px] uppercase tracking-widest mt-1 opacity-60">Soil Organic Matter</div>
                  </div>
                  <div className="w-full h-px bg-oat/10" />
                  <div>
                    <div className="text-3xl font-editorial text-terracotta">{farm.stats.carbon}</div>
                    <div className="text-[10px] uppercase tracking-widest mt-1 opacity-60">Estimated Carbon Drawdown</div>
                  </div>
                  <div className="w-full h-px bg-oat/10" />
                  <div>
                    <div className="text-3xl font-editorial text-terracotta">{farm.stats.biodiversity}</div>
                    <div className="text-[10px] uppercase tracking-widest mt-1 opacity-60">Flora & Fauna Increase</div>
                  </div>
                </div>
              </div>

              {/* Produce List */}
              <div className="border border-soil/10 p-8 bg-white">
                <h3 className="text-xs uppercase tracking-widest mb-6 text-soil/50">Current Produce</h3>
                <ul className="space-y-4">
                  {farm.produce.map(item => (
                    <li key={item} className="flex justify-between items-center text-sm font-light text-soil border-b border-soil/5 pb-2">
                      <span>{item}</span>
                      <span className="text-forest text-[10px] uppercase tracking-widest">Available</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full mt-8 py-3 border border-soil/20 text-xs uppercase tracking-widest hover:bg-soil hover:text-oat transition-colors">
                  Order Direct
                </button>
              </div>

              {/* Booking */}
              <div className="bg-terracotta/10 p-8 text-center border border-terracotta/20">
                <h3 className="text-xl font-editorial text-soil mb-2">Visit the Farm</h3>
                <p className="text-sm font-light text-soil/70 mb-6">Book a guided soil health tour and tasting.</p>
                <button className="w-full py-3 bg-terracotta text-oat text-xs uppercase tracking-widest hover:bg-soil transition-colors">
                  View Dates
                </button>
              </div>

            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
