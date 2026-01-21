import Link from "next/link";

export default function Home() {
  return (
    <div>
      <section className="border-b">
        <div className="container mx-auto px-4 py-14">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div className="space-y-4">
              <p className="inline-flex items-center rounded-full bg-primary/15 px-3 py-1 text-xs font-bold text-foreground ring-1 ring-primary/25">
                Pedidos por WhatsApp 💬
              </p>
              <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
                Cosas ricas para tu merienda
              </h1>
              <p className="text-base text-muted-foreground md:text-lg">
                Facturas, budines, tortas y más. Mirá el catálogo, armá tu carrito y
                cerramos el pedido por WhatsApp.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/productos"
                  className="rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-primary-foreground shadow hover:opacity-90"
                >
                  Ver productos
                </Link>
                <Link
                  href="/como-comprar"
                  className="rounded-full bg-card px-5 py-3 text-sm font-extrabold text-foreground ring-1 ring-border hover:opacity-90"
                >
                  Cómo comprar
                </Link>
              </div>
            </div>

            <div className="rounded-3xl bg-card p-6 shadow-sm ring-1 ring-border">
              <div className="aspect-[4/3] w-full rounded-2xl bg-primary/15 ring-1 ring-primary/25" />
              <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs text-muted-foreground">
                <div className="rounded-xl bg-muted p-3">Envíos</div>
                <div className="rounded-xl bg-muted p-3">Retiro</div>
                <div className="rounded-xl bg-muted p-3">Pedidos</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container mx-auto px-4 py-10">
          <h2 className="text-xl font-extrabold tracking-tight">Destacados</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            En el próximo paso cargamos productos y armamos el catálogo.
          </p>
        </div>
      </section>
    </div>
  );
}
