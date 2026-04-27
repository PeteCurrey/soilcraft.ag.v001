import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Metadata } from "next";

// Mock data generator for locations
const getLocationData = (region: string) => {
  const formattedRegion = region.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return {
    slug: region,
    name: formattedRegion,
    farmCount: Math.floor(Math.random() * 40) + 10,
    featuredFarms: [
      { name: `Green Acres ${formattedRegion}`, slug: "green-acres", produce: "Organic Veg" },
      { name: `Highland Beef ${formattedRegion}`, slug: "highland-beef", produce: "Pasture Meat" },
      { name: `Heritage Grains ${formattedRegion}`, slug: "heritage-grains", produce: "Flour & Grain" }
    ]
  };
};

export async function generateMetadata({ params }: { params: Promise<{ region: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const location = getLocationData(resolvedParams.region);
  return {
    title: `Regenerative Farms in ${location.name} | Buy Local Food`,
    description: `Discover ${location.farmCount}+ certified regenerative farms in ${location.name}. Buy direct, support local soil health, and find nutrient-dense food near you.`
  };
}

export default async function LocationPage({ params }: { params: Promise<{ region: string }> }) {
  const resolvedParams = await params;
  const location = getLocationData(resolvedParams.region);

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Header />
      
      <main className="flex-grow pt-20">
        <section className="bg-soil text-oat py-24 relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-20">
             <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2560" alt="Landscape" className="w-full h-full object-cover mix-blend-luminosity" />
          </div>
          <div className="container mx-auto px-6 max-w-4xl relative z-10">
            <span className="text-terracotta uppercase tracking-[0.4em] text-xs mb-8 block">Local Directory</span>
            <h1 className="text-5xl md:text-7xl font-editorial mb-8 leading-tight">
              Regenerative Farms in <span className="italic text-terracotta">{location.name}</span>
            </h1>
            <p className="text-oat/70 text-lg font-light max-w-2xl">
              Connect directly with {location.farmCount} pioneers restoring soil health and producing nutrient-dense food across {location.name}.
            </p>
          </div>
        </section>

        <section className="py-24 container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            
            <div className="lg:w-2/3">
              <h2 className="text-3xl font-editorial text-soil mb-8">Featured Farms in {location.name}</h2>
              <div className="space-y-6">
                {location.featuredFarms.map((farm, idx) => (
                  <Link href={`/farms/${farm.slug}`} key={idx} className="block group border border-soil/10 p-6 bg-white hover:border-terracotta transition-colors">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-xl font-editorial text-soil group-hover:text-terracotta transition-colors mb-2">{farm.name}</h3>
                        <p className="text-sm font-light text-soil/70">{farm.produce}</p>
                      </div>
                      <div className="text-xs uppercase tracking-widest text-terracotta border border-terracotta/30 px-4 py-2 group-hover:bg-terracotta group-hover:text-oat transition-colors">
                        View Profile
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-12 text-center">
                 <Link href="/farms" className="px-8 py-3 border border-soil/20 text-xs uppercase tracking-widest hover:bg-soil hover:text-oat transition-colors inline-block">
                   View All {location.farmCount} Farms
                 </Link>
              </div>
            </div>

            <div className="lg:w-1/3">
              <div className="bg-oat/30 p-8 border border-soil/10 sticky top-32">
                <h3 className="text-xl font-editorial text-soil mb-4">Why Buy Regenerative in {location.name}?</h3>
                <p className="text-sm font-light text-soil/70 mb-6 leading-relaxed">
                  Purchasing directly from local regenerative farmers ensures that your money stays within the {location.name} economy while supporting practices that draw down carbon, increase local biodiversity, and improve the water cycle in your immediate watershed.
                </p>
                <div className="bg-white p-4 border border-soil/5">
                  <h4 className="text-xs uppercase tracking-widest text-soil font-bold mb-2">Local Stats</h4>
                  <ul className="text-xs font-light text-soil/70 space-y-2">
                    <li className="flex justify-between border-b border-soil/5 pb-1"><span>Farms</span> <span>{location.farmCount}</span></li>
                    <li className="flex justify-between border-b border-soil/5 pb-1"><span>Acres Restored</span> <span>~{location.farmCount * 450}</span></li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
