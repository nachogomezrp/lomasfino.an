import Link from "next/link";
import { CartDrawer } from "@/components/CartDrawer";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-full bg-primary/20 ring-1 ring-primary/25" />
          <div className="leading-tight">
            <p className="text-base font-extrabold tracking-tight">Lomas Fino</p>
            <p className="text-xs text-muted-foreground">cosas ricas</p>
          </div>
        </Link>

        {/* Derecha: nav + carrito */}
        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-4 text-sm md:flex">
            <Link className="hover:opacity-80" href="/productos">
              Productos
            </Link>
            <Link className="hover:opacity-80" href="/como-comprar">
              Cómo comprar
            </Link>
            <Link className="hover:opacity-80" href="/contacto">
              Contacto
            </Link>
          </nav>

          <CartDrawer />
        </div>
      </div>
    </header>
  );
}
