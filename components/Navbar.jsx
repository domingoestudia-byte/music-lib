import Link from "next/link";

const links = [
  { href: "/", label: "Canciones" },
  { href: "/artistas", label: "Artistas" },
  { href: "/anadir", label: "Añadir" },
  { href: "/favoritos", label: "Favoritos" },
  { href: "/buscar-api", label: "Buscar API" },
  { href: "/buscar-previews", label: "Audio" },
];

const linkClass =
  "flex items-center rounded-xl px-3 py-2 text-sm font-semibold text-zinc-400 transition-all duration-300 hover:bg-white/5 hover:text-[var(--neon-cyan)] hover:shadow-[0_0_15px_rgba(77,220,255,0.2)]";

export default function Navbar() {
  return (
    <>
      <nav className="hidden h-full flex-col gap-8 p-5 md:flex">
        <Link href="/" className="flex h-20 w-full items-center justify-center">
          <img src="/logo.png" alt="MusicApp" className="h-full w-full object-contain" />
        </Link>
        <ul className="flex flex-col gap-1">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={linkClass}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav className="flex h-full items-center gap-3 px-3 md:hidden">
        <Link href="/" className="h-10 w-28 flex-shrink-0">
          <img src="/logo.png" alt="MusicApp" className="h-full w-full object-contain" />
        </Link>
        <ul className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto pb-1">
          {links.map(({ href, label }) => (
            <li key={href} className="flex-shrink-0">
               <Link href={href} className="block rounded-lg px-3 py-2 text-sm font-semibold text-zinc-400 transition-all duration-300 hover:bg-white/5 hover:text-[var(--neon-cyan)] hover:shadow-[0_0_15px_rgba(77,220,255,0.2)]">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
