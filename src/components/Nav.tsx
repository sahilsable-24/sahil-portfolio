import Link from "next/link";
import { nav, site } from "@/data/site";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-background">
      <nav aria-label="Main" className="shell flex h-12 items-center justify-between text-[13px]">
        <Link href="/" className="flex h-full items-center font-semibold text-foreground">
          {site.name}
        </Link>
        <ul className="flex h-full gap-5 sm:gap-8">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex h-full items-center text-secondary transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}