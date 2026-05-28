import Link from "next/link";

const links = [
  { href: "/", label: "Canciones" },
  { href: "/anadir", label: "Añadir" },
  { href: "/favoritos", label: "Favoritos" },
  { href: "/buscar-api", label: "Buscar API" },
];

export default function NavbarApi() {
  return (
    <>
      {/* Sidebar — solo en md+ */}
      <nav className="hidden md:flex flex-col gap-8 p-6 h-full">
        <Link href="/" className="font-mono text-2xl tracking-widest">
          <span className="text-emerald-400">M</span>usic<span className="text-emerald-400">L</span>ib
        </Link>
        <ul className="flex flex-col gap-1">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex items-center px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-700/60 transition-all duration-200"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Barra superior — solo en móvil */}
      <nav className="md:hidden flex items-center justify-between px-4 h-full">
        <Link href="/" className="font-mono text-xl tracking-widest">
          <span className="text-emerald-400">M</span>usic<span className="text-emerald-400">L</span>ib
        </Link>
        <ul className="flex items-center gap-1">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-700/60 transition-all duration-200"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
