import Link from "next/link";

const navLinks = [
  { name: "Farms", href: "/farms" },
  { name: "Hub", href: "/hub" },
  { name: "Learn", href: "/learn" },
  { name: "Marketplace", href: "/marketplace" },
];

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300 bg-cream/80 backdrop-blur-md border-b border-forest/10">
      <nav className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-editorial tracking-tight text-forest">
          Soilcraft
        </Link>
        
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-widest text-soil/80 hover:text-forest transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          href="/for-farmers"
          className="px-6 py-2 bg-forest text-oat text-sm uppercase tracking-widest hover:bg-soil transition-all duration-300"
        >
          Join Movement
        </Link>
      </nav>
    </header>
  );
}
