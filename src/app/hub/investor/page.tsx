import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function InvestorPortal() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Header />
      
      <main className="flex-grow pt-20">
        <section className="bg-soil text-oat py-32">
          <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-terracotta uppercase tracking-[0.4em] text-xs mb-8 block">Institutional Portal</span>
              <h1 className="text-5xl md:text-7xl font-editorial mb-8 leading-tight">
                Invest in the <span className="italic">Future of Food</span>
              </h1>
              <p className="text-oat/70 text-lg font-light mb-12 max-w-xl leading-relaxed">
                Data-led ESG reporting, institutional insights, and natural capital investment opportunities across the regenerative agriculture sector.
              </p>
            </div>
            <div className="bg-oat/5 p-8 md:p-12 border border-oat/10">
              <h3 className="text-2xl font-editorial mb-6">Request Data Access</h3>
              <form className="flex flex-col space-y-4">
                <input type="text" placeholder="Institution Name" className="bg-transparent border border-oat/30 px-4 py-3 text-sm focus:outline-none focus:border-terracotta transition-colors text-oat placeholder-oat/50" />
                <input type="email" placeholder="Corporate Email" className="bg-transparent border border-oat/30 px-4 py-3 text-sm focus:outline-none focus:border-terracotta transition-colors text-oat placeholder-oat/50" />
                <select className="bg-transparent border border-oat/30 px-4 py-3 text-sm focus:outline-none focus:border-terracotta transition-colors text-oat/50">
                  <option value="" disabled selected>Area of Interest</option>
                  <option value="esg">ESG Reporting Data</option>
                  <option value="carbon">Carbon Credits / Natural Capital</option>
                  <option value="investment">Direct Farm Investment</option>
                </select>
                <button className="bg-terracotta text-oat px-8 py-4 text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-soil transition-colors mt-4">
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="py-24 container mx-auto px-6">
          <h2 className="text-3xl font-editorial text-soil mb-12 text-center">Featured Intelligence Briefings</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-soil/10 p-8 bg-white flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-terracotta mb-4">Q2 2026 Report</span>
              <h3 className="text-xl font-editorial text-soil mb-4">UK Natural Capital Markets: Growth & Yield</h3>
              <p className="text-soil/70 font-light text-sm mb-8 flex-grow">An analysis of the emerging biodiversity net gain (BNG) and carbon markets for UK landowners.</p>
              <button className="text-xs uppercase tracking-widest text-soil font-bold border-b border-soil/20 pb-1 self-start hover:border-terracotta transition-colors">Download Preview</button>
            </div>
            <div className="border border-soil/10 p-8 bg-white flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-terracotta mb-4">Case Study</span>
              <h3 className="text-xl font-editorial text-soil mb-4">Supply Chain Resilience through Regeneration</h3>
              <p className="text-soil/70 font-light text-sm mb-8 flex-grow">How mid-tier food brands are securing supply by investing directly in farmer transitions.</p>
              <button className="text-xs uppercase tracking-widest text-soil font-bold border-b border-soil/20 pb-1 self-start hover:border-terracotta transition-colors">Download Preview</button>
            </div>
             <div className="border border-soil/10 p-8 bg-white flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-terracotta mb-4">Market Sizing</span>
              <h3 className="text-xl font-editorial text-soil mb-4">The Premium on Soil Health</h3>
              <p className="text-soil/70 font-light text-sm mb-8 flex-grow">Consumer willingness to pay for verified regenerative produce across EU and UK markets.</p>
              <button className="text-xs uppercase tracking-widest text-soil font-bold border-b border-soil/20 pb-1 self-start hover:border-terracotta transition-colors">Download Preview</button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
