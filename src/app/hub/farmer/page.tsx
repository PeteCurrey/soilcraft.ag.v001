import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export default function FarmerHub() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Header />
      
      <main className="flex-grow pt-20">
        <section className="bg-forest text-oat py-32 border-b border-oat/10">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <span className="text-terracotta uppercase tracking-[0.4em] text-xs mb-8 block">Intelligence Centre</span>
            <h1 className="text-5xl md:text-7xl font-editorial mb-8 leading-tight">
              Tools for the <span className="italic">Transition</span>
            </h1>
            <p className="text-oat/70 text-lg font-light mb-12 max-w-2xl mx-auto">
              Access transition guides, monthly updated grant databases, soil testing resources, and peer farm case studies.
            </p>
          </div>
        </section>

        <section className="py-24 container mx-auto px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
            
            {/* Gated Content Teaser */}
            <div className="md:col-span-8 space-y-12">
              <div className="border border-soil/10 p-8 relative overflow-hidden group bg-white">
                <div className="absolute inset-0 bg-soil/5 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-terracotta text-oat px-4 py-2 text-xs uppercase tracking-widest">Members Only</span>
                </div>
                <h3 className="text-2xl font-editorial text-soil mb-3">Defra SFI Grants Database (Updated April 2026)</h3>
                <p className="text-soil/70 font-light text-sm mb-4">Comprehensive, searchable database of all current UK government funding available for regenerative practices.</p>
                <div className="w-full h-2 bg-soil/5 rounded-full overflow-hidden"><div className="w-1/3 h-full bg-terracotta"></div></div>
              </div>

              <div className="border border-soil/10 p-8 relative overflow-hidden group bg-white">
                 <div className="absolute inset-0 bg-soil/5 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-terracotta text-oat px-4 py-2 text-xs uppercase tracking-widest">Members Only</span>
                </div>
                <h3 className="text-2xl font-editorial text-soil mb-3">Case Study: Zero-Till Transition in Heavy Clay</h3>
                <p className="text-soil/70 font-light text-sm mb-4">How John Smith managed his first 3 years of zero-till without yield loss in challenging soil conditions.</p>
              </div>
              
              <div className="border border-soil/10 p-8 relative overflow-hidden group bg-white">
                 <div className="absolute inset-0 bg-soil/5 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-terracotta text-oat px-4 py-2 text-xs uppercase tracking-widest">Members Only</span>
                </div>
                <h3 className="text-2xl font-editorial text-soil mb-3">Equipment Review: Direct Drills 2026</h3>
                <p className="text-soil/70 font-light text-sm mb-4">Independent analysis of the top 5 direct drills for UK conditions, based on member feedback.</p>
              </div>
            </div>

            {/* Subscription Box */}
            <div className="md:col-span-4">
              <div className="bg-soil text-oat p-8 sticky top-32">
                <h3 className="text-2xl font-editorial mb-4">Join the Network</h3>
                <p className="text-oat/70 font-light text-sm mb-8 leading-relaxed">
                  The Intelligence Centre is a private network for serious practitioners. Subscribe to unlock all resources, databases, and peer-to-peer forums.
                </p>
                <div className="text-4xl font-editorial text-terracotta mb-2">£49<span className="text-sm text-oat/50 font-sans tracking-normal">/mo</span></div>
                <p className="text-xs uppercase tracking-widest text-oat/40 mb-8">Billed annually or £59 month-to-month</p>
                <button className="w-full py-4 bg-terracotta text-oat text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-soil transition-colors mb-4">
                  Become a Member
                </button>
                <p className="text-center text-[10px] uppercase tracking-widest text-oat/40">Cancel anytime. 14-day guarantee.</p>
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
