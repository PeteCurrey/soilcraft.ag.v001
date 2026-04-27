import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

const ARTICLES = [
  {
    title: "How to Find Regenerative Food Near You",
    category: "Guide",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
    excerpt: "Navigating local farm shops, markets, and direct-to-consumer boxes."
  },
  {
    title: "What Regenerative Means for Your Health",
    category: "Science",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800",
    excerpt: "The link between soil microbiome, nutrient density, and human health."
  },
  {
    title: "Seasonal Produce: Autumn Edition",
    category: "Seasonality",
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&q=80&w=800",
    excerpt: "What to eat right now for maximum nutritional benefit and lowest impact."
  },
  {
    title: "Farm-to-Fork: Venison & Foraged Greens",
    category: "Recipe",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    excerpt: "A rich, nutrient-dense recipe from the Knepp Wildland estate."
  }
];

export default function ConsumerHub() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Header />
      
      <main className="flex-grow pt-20">
        {/* Hero */}
        <section className="bg-soil text-oat py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2560')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
          <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
            <span className="text-terracotta uppercase tracking-[0.4em] text-xs mb-8 block">For Consumers</span>
            <h1 className="text-5xl md:text-7xl font-editorial mb-8 leading-tight">
              Know Your <span className="italic">Food</span>
            </h1>
            <p className="text-oat/70 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
              Trace your meals back to the soil. Discover the profound connection between how food is grown and how it fuels your body.
            </p>
            <div className="bg-white/10 backdrop-blur-md border border-oat/20 p-8 max-w-xl mx-auto rounded-sm">
              <h3 className="text-2xl font-editorial mb-4">Join the Conscious Table</h3>
              <p className="text-sm font-light text-oat/80 mb-6">Subscribe to receive monthly seasonal guides, farm-direct box offers, and deep dives into nutritional science.</p>
              <form className="flex flex-col sm:flex-row gap-3">
                <input type="email" placeholder="Email Address" className="flex-grow bg-transparent border border-oat/30 px-4 py-3 text-sm focus:outline-none focus:border-terracotta transition-colors text-oat placeholder-oat/50" />
                <button className="bg-terracotta text-oat px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-soil transition-colors">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-24 container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-4xl font-editorial text-soil">Latest Intelligence</h2>
            <Link href="/articles" className="text-xs uppercase tracking-widest text-soil border-b border-soil/20 pb-1 hover:border-terracotta transition-colors">View All</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {ARTICLES.map((article, idx) => (
              <Link href={`/articles/${article.title.toLowerCase().replace(/ /g, '-')}`} key={idx} className="group">
                <div className="aspect-video overflow-hidden mb-6 relative">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <span className="absolute top-4 left-4 bg-cream/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-widest text-soil shadow-sm">
                    {article.category}
                  </span>
                </div>
                <h3 className="text-2xl font-editorial text-soil mb-3 group-hover:text-terracotta transition-colors">{article.title}</h3>
                <p className="text-soil/70 font-light text-sm">{article.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
