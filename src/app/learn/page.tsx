import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

const COURSES = [
  {
    title: "Soil Fundamentals",
    instructor: "Dr. Elaine Ingham",
    duration: "4 Weeks",
    level: "Beginner",
    price: "£199",
    image: "https://images.unsplash.com/photo-1599387738222-38d586118b63?auto=format&fit=crop&q=80&w=800",
    description: "An introduction to the soil food web, microbiology, and how to stop treating dirt like an inert medium."
  },
  {
    title: "Transition to Regenerative in 12 Months",
    instructor: "Gabe Brown & Network",
    duration: "12 Weeks",
    level: "Intermediate",
    price: "£499",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800",
    description: "A step-by-step operational guide to reducing inputs, planting cover crops, and integrating livestock."
  },
  {
    title: "Reading Your Soil Test Results",
    instructor: "Nicole Masters",
    duration: "2 Weeks",
    level: "Intermediate",
    price: "£89",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=800",
    description: "Move beyond N-P-K. Learn to read Haney tests and PLFA analyses to truly understand your soil health."
  },
  {
    title: "Direct-to-Consumer Sales for Farmers",
    instructor: "Joel Salatin",
    duration: "6 Weeks",
    level: "All Levels",
    price: "£299",
    image: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80&w=800",
    description: "How to build a brand, set up a farm shop, and market the premium value of regenerative produce."
  }
];

export default function Learn() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Header />
      
      <main className="flex-grow pt-20">
        <section className="bg-forest text-oat py-24">
          <div className="container mx-auto px-6 max-w-4xl">
            <span className="text-terracotta uppercase tracking-[0.4em] text-xs mb-8 block">Education</span>
            <h1 className="text-5xl md:text-7xl font-editorial mb-8">
              The Soilcraft <span className="italic">Academy</span>
            </h1>
            <p className="text-oat/70 text-lg font-light max-w-2xl">
              Masterclasses led by the pioneers of the regenerative movement. From deep soil science to direct-to-consumer business models.
            </p>
          </div>
        </section>

        <section className="py-24 container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {COURSES.map((course, idx) => (
              <div key={idx} className="flex flex-col md:flex-row gap-8 group">
                <div className="w-full md:w-2/5 aspect-square relative overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 mix-blend-multiply opacity-90" />
                  <div className="absolute top-0 left-0 w-full h-full bg-soil/20 mix-blend-overlay"></div>
                </div>
                <div className="w-full md:w-3/5 flex flex-col justify-center">
                  <div className="flex gap-3 mb-4">
                    <span className="text-[10px] uppercase tracking-widest text-terracotta border border-terracotta/30 px-2 py-1">{course.level}</span>
                    <span className="text-[10px] uppercase tracking-widest text-soil/50 border border-soil/20 px-2 py-1">{course.duration}</span>
                  </div>
                  <h3 className="text-2xl font-editorial text-soil mb-2 group-hover:text-terracotta transition-colors">{course.title}</h3>
                  <p className="text-xs uppercase tracking-widest text-soil/50 mb-4">By {course.instructor}</p>
                  <p className="text-sm font-light text-soil/70 mb-8">{course.description}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-lg font-editorial text-soil">{course.price}</span>
                    <Link href={`/learn/${course.title.toLowerCase().replace(/ /g, '-')}`} className="text-xs uppercase tracking-widest text-soil font-bold border-b border-soil/20 pb-1 hover:border-terracotta transition-colors">
                      View Curriculum
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
