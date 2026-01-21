import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";


export default function ProductosPage() {
  const available = products.filter((p) => p.isAvailable !== false);

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Productos</h1>
        <p className="text-sm text-muted-foreground">
          Armá tu carrito y completamos el pedido por WhatsApp.
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {available.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
