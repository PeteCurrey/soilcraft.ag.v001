import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

const PRODUCTS = [
  {
    name: "Wildfarmed Flour Blend",
    brand: "Wildfarmed",
    category: "Food",
    price: "£6.50",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
    description: "Stoneground flour grown in a diverse system without chemicals."
  },
  {
    name: "Bio-stimulant Kelp Extract",
    brand: "Ocean Harvest",
    category: "Soil Inputs",
    price: "£45.00",
    image: "https://images.unsplash.com/photo-1615818469908-cb26233a1a14?auto=format&fit=crop&q=80&w=800",
    description: "Cold-pressed organic kelp to boost soil microbial activity."
  },
  {
    name: "Regenerative Beef Tallow",
    brand: "Knepp Estate",
    category: "Food",
    price: "£12.00",
    image: "https://images.unsplash.com/photo-1615937691194-97dbd3f3dc29?auto=format&fit=crop&q=80&w=800",
    description: "Pure tallow from pasture-raised, conservation-grazed cattle."
  },
  {
    name: "Soil Microbe Test Kit",
    brand: "Microbiometer",
    category: "Equipment",
    price: "£120.00",
    image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=800",
    description: "In-field smartphone testing for fungal to bacterial ratios."
  }
];

export default function Marketplace() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Header />
      
      <main className="flex-grow pt-20">
        <section className="bg-soil text-oat py-24">
          <div className="container mx-auto px-6 text-center max-w-3xl">
            <h1 className="text-5xl font-editorial mb-6">The Curated Marketplace</h1>
            <p className="text-oat/70 font-light text-lg">
              Expertly vetted regenerative food brands, biological soil inputs, and transition equipment. Every purchase supports the movement.
            </p>
          </div>
        </section>

        <section className="py-12 container mx-auto px-6">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide mb-12 border-b border-soil/10">
            <button className="text-soil text-xs uppercase tracking-widest font-bold border-b-2 border-soil pb-4">All Products</button>
            <button className="text-soil/50 text-xs uppercase tracking-widest hover:text-soil transition-colors pb-4">Food & Drink</button>
            <button className="text-soil/50 text-xs uppercase tracking-widest hover:text-soil transition-colors pb-4">Soil Inputs</button>
            <button className="text-soil/50 text-xs uppercase tracking-widest hover:text-soil transition-colors pb-4">Equipment</button>
            <button className="text-soil/50 text-xs uppercase tracking-widest hover:text-soil transition-colors pb-4">Books & Media</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product, idx) => (
              <Link href={`/marketplace/${product.name.toLowerCase().replace(/ /g, '-')}`} key={idx} className="group">
                <div className="aspect-[4/5] bg-soil/5 mb-4 relative overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 mix-blend-multiply opacity-90" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 text-[9px] uppercase tracking-widest text-soil shadow-sm">
                    {product.category}
                  </div>
                </div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-editorial text-lg text-soil group-hover:text-terracotta transition-colors">{product.name}</h3>
                  <span className="text-sm font-light text-soil">{product.price}</span>
                </div>
                <p className="text-[10px] uppercase tracking-widest text-soil/50 mb-2">{product.brand}</p>
                <p className="text-xs font-light text-soil/70 line-clamp-2">{product.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
