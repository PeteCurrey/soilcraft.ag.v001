import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const ADVISORS = [
  {
    name: "Dr. Elena Rostova",
    role: "Chief Soil Microbiologist",
    bio: "Former head of Soil Sciences at Oxford University. Leading researcher in mycorrhizal networks.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "James 'Mack' MacAlister",
    role: "Regenerative Agronomist",
    bio: "Pioneered the integration of holistic planned grazing in temperate European climates.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Dr. Sarah Chen",
    role: "Nutritional Density Lead",
    bio: "Authored the definitive meta-analysis linking soil organic matter to human microbiome health.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
  }
];

const TIMELINE = [
  {
    year: "1938",
    title: "Yearbook of Agriculture",
    content: "\"The soil is the one indestructible, immutable asset that the nation possesses. It is the one resource that cannot be exhausted.\" — A stark warning following the Dust Bowl."
  },
  {
    year: "1981",
    title: "The Rodale Institute",
    content: "Coined the term 'Regenerative Agriculture', shifting the focus from 'sustainable' (maintaining a degraded system) to 'regenerative' (actively improving it)."
  },
  {
    year: "2015",
    title: "The 4p1000 Initiative",
    content: "Launched at COP21 in Paris. An international effort demonstrating that increasing soil carbon by just 0.4% per year would halt the increase of CO2 in the atmosphere."
  },
  {
    year: "2026",
    title: "The Soilcraft Era",
    content: "The launch of Soilcraft. Bringing institutional intelligence, consumer transparency, and farmer support into a single, cohesive platform to accelerate the global transition."
  }
];

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Header />
      
      <main className="flex-grow pt-20">
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-soil">
            <img 
              src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=2560" 
              alt="Hands in soil" 
              className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
            />
          </div>
          <div className="relative z-10 text-center px-6 max-w-4xl text-oat">
            <h1 className="text-6xl md:text-8xl font-editorial mb-8 leading-tight">
              Why Soil Is <span className="italic">Everything</span>
            </h1>
            <p className="text-xl font-light leading-relaxed max-w-2xl mx-auto opacity-90">
              Civilisations rise and fall with the health of their topsoil. We are on a mission to ensure ours rises.
            </p>
          </div>
        </section>

        <section className="py-32 container mx-auto px-6 max-w-3xl text-center">
          <p className="text-2xl md:text-3xl font-editorial text-soil leading-relaxed mb-12">
            "Despite all our accomplishments, we owe our existence to a six-inch layer of topsoil and the fact that it rains."
          </p>
          <span className="text-xs uppercase tracking-widest text-terracotta font-bold">— Paul Harvey</span>
        </section>

        <section className="bg-oat/30 py-32">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-editorial text-soil mb-4">The Movement Timeline</h2>
              <p className="text-soil/70 font-light">From crisis to regeneration.</p>
            </div>
            
            <div className="space-y-16 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-px before:bg-soil/20">
              {TIMELINE.map((item, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-soil/20 bg-cream shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm">
                    <div className="w-2 h-2 bg-terracotta rounded-full"></div>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white border border-soil/10">
                    <span className="text-terracotta font-bold font-editorial text-2xl mb-2 block">{item.year}</span>
                    <h3 className="text-lg font-editorial text-soil mb-2">{item.title}</h3>
                    <p className="text-soil/70 font-light text-sm leading-relaxed">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-editorial text-soil mb-4">Scientific Advisory Board</h2>
            <p className="text-soil/70 font-light max-w-2xl mx-auto">
              Our intelligence and reporting are guided by leading minds in microbiology, agronomy, and nutritional science.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {ADVISORS.map((advisor, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-6 border border-soil/10 p-2">
                  <img src={advisor.image} alt={advisor.name} className="w-full h-full object-cover rounded-full filter grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <h3 className="text-xl font-editorial text-soil mb-1">{advisor.name}</h3>
                <p className="text-[10px] uppercase tracking-widest text-terracotta mb-4">{advisor.role}</p>
                <p className="text-sm font-light text-soil/70">{advisor.bio}</p>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
