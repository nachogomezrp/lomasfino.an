"use client";

import type { Product } from "@/types/product";
import { useCart } from "@/store/cart.store";

function formatArs(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCart((s) => s.addItem);

  return (
    <article className="rounded-3xl bg-card p-5 shadow-sm ring-1 ring-border">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-muted-foreground">
            {product.category}
          </p>
          <h3 className="mt-1 text-lg font-extrabold tracking-tight">
            {product.name}
          </h3>
        </div>

        {product.isFeatured ? (
          <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-extrabold ring-1 ring-primary/25">
            Destacado
          </span>
        ) : null}
      </div>

      <div className="mt-4 aspect-[4/3] w-full rounded-2xl bg-primary/10 ring-1 ring-primary/20" />

      <p className="mt-4 text-sm text-muted-foreground">{product.description}</p>

      <div className="mt-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-lg font-extrabold">{formatArs(product.priceArs)}</p>
          <p className="text-xs text-muted-foreground">
            {product.unitLabel ?? "unidad"}
          </p>
        </div>

        <button
          type="button"
          className="rounded-full bg-primary px-4 py-2 text-sm font-extrabold text-primary-foreground shadow hover:opacity-90"
          onClick={() => {
            console.log("ADD:", product.name);
            addItem(product);
          }}
        >
          Agregar
        </button>
      </div>
    </article>
  );
}
