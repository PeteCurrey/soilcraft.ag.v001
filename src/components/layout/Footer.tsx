import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-soil text-oat pt-24 pb-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-oat/10 pb-16">
        <div className="md:col-span-1">
          <h2 className="text-3xl font-editorial mb-6">Soilcraft</h2>
          <p className="text-oat/60 leading-relaxed font-light">
            Cultivating the future of regenerative agriculture through intelligence, community, and transparency.
          </p>
        </div>
        
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] mb-8 opacity-50">Intelligence</h3>
          <ul className="space-y-4 text-sm tracking-wide font-light">
            <li><Link href="/farms" className="hover:text-terracotta transition-colors">Farm Directory</Link></li>
            <li><Link href="/hub/farmer" className="hover:text-terracotta transition-colors">Farmer Intel</Link></li>
            <li><Link href="/hub/investor" className="hover:text-terracotta transition-colors">Investor Portal</Link></li>
            <li><Link href="/glossary" className="hover:text-terracotta transition-colors">Glossary</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] mb-8 opacity-50">Community</h3>
          <ul className="space-y-4 text-sm tracking-wide font-light">
            <li><Link href="/about" className="hover:text-terracotta transition-colors">Our Mission</Link></li>
            <li><Link href="/hub/consumer" className="hover:text-terracotta transition-colors">Consumer Hub</Link></li>
            <li><Link href="/marketplace" className="hover:text-terracotta transition-colors">Marketplace</Link></li>
            <li><Link href="/learn" className="hover:text-terracotta transition-colors">Courses</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] mb-8 opacity-50">Newsletter</h3>
          <p className="text-sm font-light mb-6">Receive monthly insights on regenerative transitions.</p>
          <form className="flex flex-col space-y-3">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="bg-transparent border border-oat/20 px-4 py-3 text-sm focus:outline-none focus:border-terracotta transition-colors"
            />
            <button className="bg-oat text-soil py-3 text-xs uppercase tracking-widest font-bold hover:bg-terracotta hover:text-oat transition-all">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-12 flex flex-col md:row items-center justify-between text-[10px] uppercase tracking-[0.3em] text-oat/40">
        <p>© 2026 Soilcraft Intelligence. All Rights Reserved.</p>
        <div className="flex space-x-8 mt-6 md:mt-0">
          <Link href="/privacy" className="hover:text-oat transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-oat transition-colors">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
