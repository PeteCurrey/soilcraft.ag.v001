import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Suspense } from "react";

// Mock Data
const FARMS = [
  {
    slug: "wild-farmed",
    name: "Wild Farmed Estates",
    county: "Yorkshire",
    acreage: "1,200 Acres",
    produce: "Heritage Grains, Cover Crops",
    certifications: ["Regenerative Organic", "B-Corp"],
    image: "https://images.unsplash.com/photo-1594488311317-062e783459c3?auto=format&fit=crop&q=80&w=800"
  },
  {
    slug: "daylesford",
    name: "Daylesford Organic",
    county: "Cotswolds",
    acreage: "2,500 Acres",
    produce: "Mixed Veg, Dairy, Meat",
    certifications: ["Organic", "Biodynamic"],
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800"
  },
  {
    slug: "knepp-estate",
    name: "Knepp Wildland",
    county: "West Sussex",
    acreage: "3,500 Acres",
    produce: "Wild Range Meat",
    certifications: ["Rewilding", "Pasture Fed"],
    image: "https://images.unsplash.com/photo-1505991597576-9d365dc13745?auto=format&fit=crop&q=80&w=800"
  },
  {
    slug: "riverford",
    name: "Riverford Organic",
    county: "Devon",
    acreage: "800 Acres",
    produce: "Vegetables, Fruit",
    certifications: ["Organic", "B-Corp"],
    image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=800"
  }
];

export default function FarmsDirectory() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Header />
      
      <main className="flex-grow pt-20 flex flex-col md:flex-row h-[calc(100vh-80px)]">
        {/* Left Side: Map Placeholder */}
        <div className="w-full md:w-1/2 lg:w-3/5 h-[50vh] md:h-full bg-soil/10 relative order-2 md:order-1 border-r border-soil/20">
          <div className="absolute inset-0 flex items-center justify-center flex-col text-soil/50">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mb-4 opacity-50">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
            </svg>
            <span className="uppercase tracking-[0.2em] text-xs font-bold">Interactive Map Component</span>
            <span className="text-sm font-light mt-2 max-w-xs text-center">(Mapbox GL JS will render here, showing 4,000+ farms)</span>
          </div>
        </div>

        {/* Right Side: Filters & List */}
        <div className="w-full md:w-1/2 lg:w-2/5 h-auto md:h-full overflow-y-auto order-1 md:order-2 bg-cream flex flex-col">
          {/* Header & Filters */}
          <div className="p-6 md:p-8 bg-cream border-b border-soil/10 sticky top-0 z-10">
            <h1 className="text-3xl font-editorial mb-2 text-soil">Discover Farms</h1>
            <p className="text-soil/60 text-sm font-light mb-6">Showing {FARMS.length} farms near you</p>
            
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              <button className="whitespace-nowrap px-4 py-2 border border-soil/20 rounded-full text-xs uppercase tracking-widest hover:border-forest transition-colors">Any Certification</button>
              <button className="whitespace-nowrap px-4 py-2 border border-soil/20 rounded-full text-xs uppercase tracking-widest hover:border-forest transition-colors">Produce Type</button>
              <button className="whitespace-nowrap px-4 py-2 border border-soil/20 rounded-full text-xs uppercase tracking-widest hover:border-forest transition-colors">Farm Shop</button>
            </div>
          </div>

          {/* Farm Grid */}
          <div className="p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {FARMS.map((farm) => (
              <Link href={`/farms/${farm.slug}`} key={farm.slug} className="group">
                <div className="aspect-[4/3] overflow-hidden rounded-sm mb-4 relative">
                  <img src={farm.image} alt={farm.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-2 right-2 flex gap-1 flex-col">
                    {farm.certifications.map(cert => (
                      <span key={cert} className="bg-cream/90 backdrop-blur-sm text-soil text-[9px] uppercase tracking-wider px-2 py-1 shadow-sm">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-editorial text-xl text-soil group-hover:text-terracotta transition-colors">{farm.name}</h3>
                  <span className="text-xs uppercase tracking-wider text-soil/50 mt-1">{farm.county}</span>
                </div>
                <p className="text-xs font-light text-soil/70 mb-1">{farm.acreage}</p>
                <p className="text-xs font-light text-soil/70 italic">{farm.produce}</p>
              </Link>
            ))}
          </div>
          <div className="p-8 text-center pb-24 md:pb-8">
             <button className="px-8 py-3 border border-soil/20 text-xs uppercase tracking-widest hover:bg-soil hover:text-oat transition-colors">
               Load More
             </button>
          </div>
        </div>
      </main>
    </div>
  );
}
