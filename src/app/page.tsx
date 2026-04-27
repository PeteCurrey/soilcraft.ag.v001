import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow">
        {/* Cinematic Hero */}
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-forest">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-forest/40 z-10" />
            {/* Placeholder for cinematic video/image */}
            <img 
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2560" 
              alt="Regenerative Farm"
              className="w-full h-full object-cover animate-reveal"
            />
          </div>
          
          <div className="relative z-20 text-center px-6 max-w-5xl mt-20">
            <span className="text-oat/80 uppercase tracking-[0.4em] text-xs mb-8 block animate-fade-in">Established 2026</span>
            <h1 className="text-5xl md:text-8xl font-editorial text-oat mb-10 leading-tight">
              Find the Farms That <br /> <span className="italic">Feed the Future</span>
            </h1>
            <p className="text-oat/70 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
              Soilcraft is the world&apos;s most visually stunning regenerative farming and conscious food intelligence platform.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link href="/farms" className="px-10 py-4 bg-terracotta text-oat uppercase tracking-widest text-sm hover:bg-soil transition-all duration-500 w-full md:w-auto">
                Explore Directory
              </Link>
              <Link href="/about" className="px-10 py-4 border border-oat/30 text-oat uppercase tracking-widest text-sm hover:bg-oat hover:text-forest transition-all duration-500 w-full md:w-auto">
                Our Mission
              </Link>
            </div>
          </div>
          
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 animate-bounce">
            <div className="w-px h-16 bg-gradient-to-b from-oat/0 via-oat to-oat/0" />
          </div>
        </section>

        {/* Audience Entry Points */}
        <section className="py-32 bg-cream">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <Link href="/hub/farmer" className="group">
                <div className="aspect-[3/4] overflow-hidden mb-8">
                  <img src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800" alt="Farmer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <h3 className="text-3xl font-editorial mb-4">For Farmers</h3>
                <p className="text-soil/70 font-light leading-relaxed mb-6">Transition tools, grant databases, and soil health intelligence for the modern steward.</p>
                <span className="text-terracotta uppercase tracking-widest text-xs font-bold border-b border-terracotta/20 pb-1">Enter Portal</span>
              </Link>
              
              <Link href="/hub/consumer" className="group">
                <div className="aspect-[3/4] overflow-hidden mb-8">
                  <img src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80&w=800" alt="Consumer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <h3 className="text-3xl font-editorial mb-4">For Consumers</h3>
                <p className="text-soil/70 font-light leading-relaxed mb-6">Trace your food back to the soil. Discover local farms and seasonal nutrient density.</p>
                <span className="text-terracotta uppercase tracking-widest text-xs font-bold border-b border-terracotta/20 pb-1">Discover Food</span>
              </Link>

              <Link href="/hub/investor" className="group">
                <div className="aspect-[3/4] overflow-hidden mb-8">
                  <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?auto=format&fit=crop&q=80&w=800" alt="Investor" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <h3 className="text-3xl font-editorial mb-4">For Investors</h3>
                <p className="text-soil/70 font-light leading-relaxed mb-6">Data-led ESG reporting and institutional insights into the future of food security.</p>
                <span className="text-terracotta uppercase tracking-widest text-xs font-bold border-b border-terracotta/20 pb-1">View Reports</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Soil Health Index Teaser */}
        <section className="py-32 bg-forest text-oat relative overflow-hidden">
          <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-terracotta uppercase tracking-[0.3em] text-xs mb-6 block">Real-time Intelligence</span>
              <h2 className="text-4xl md:text-6xl font-editorial mb-8 leading-tight">The Global Soil <br /> <span className="italic">Health Index</span></h2>
              <p className="text-oat/70 font-light leading-relaxed mb-10 text-lg">
                We track micronutrient density, carbon sequestration, and microbial diversity across 4,000+ certified regenerative farms globally.
              </p>
              <div className="grid grid-cols-2 gap-12">
                <div>
                  <div className="text-4xl font-editorial text-terracotta mb-2">1.2M</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-60">Metric Tons Carbon Sequestered</div>
                </div>
                <div>
                  <div className="text-4xl font-editorial text-terracotta mb-2">84%</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-60">Avg. Biodiversity Increase</div>
                </div>
              </div>
            </div>
            <div className="relative aspect-square bg-soil/30 rounded-full border border-oat/10 flex items-center justify-center p-12">
              <div className="absolute inset-0 border border-oat/5 rounded-full animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-10 border border-terracotta/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
              <div className="text-center z-10">
                <div className="text-7xl font-editorial mb-4 tracking-tighter">72.4</div>
                <div className="text-xs uppercase tracking-[0.4em] opacity-50">Global Health Avg</div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Farm Carousel Placeholder */}
        <section className="py-32 bg-cream">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-editorial mb-6 text-soil">Farm Stories</h2>
                <p className="text-soil/70 font-light">Documenting the pioneers of the regenerative movement across the United Kingdom and beyond.</p>
              </div>
              <Link href="/farms" className="text-xs uppercase tracking-widest font-bold text-soil border-b border-soil/20 pb-1 hover:border-terracotta hover:text-terracotta transition-colors">View All Farms</Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative group overflow-hidden h-[600px]">
                <img src="https://images.unsplash.com/photo-1594488311317-062e783459c3?auto=format&fit=crop&q=80&w=1200" alt="Farm" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-soil to-transparent opacity-60" />
                <div className="absolute bottom-10 left-10 text-oat">
                  <span className="text-[10px] uppercase tracking-widest mb-4 block">Yorkshire, UK</span>
                  <h3 className="text-4xl font-editorial mb-6">Wild Farmed Estates</h3>
                  <Link href="/farms/wild-farmed" className="inline-block px-8 py-3 bg-oat text-soil text-[10px] uppercase tracking-widest hover:bg-terracotta hover:text-oat transition-colors">Read Story</Link>
                </div>
              </div>
              <div className="relative group overflow-hidden h-[600px]">
                <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200" alt="Farm" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-soil to-transparent opacity-60" />
                <div className="absolute bottom-10 left-10 text-oat">
                  <span className="text-[10px] uppercase tracking-widest mb-4 block">Cotswolds, UK</span>
                  <h3 className="text-4xl font-editorial mb-6">Daylesford Organic</h3>
                  <Link href="/farms/daylesford" className="inline-block px-8 py-3 bg-oat text-soil text-[10px] uppercase tracking-widest hover:bg-terracotta hover:text-oat transition-colors">Read Story</Link>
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
