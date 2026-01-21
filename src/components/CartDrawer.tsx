"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/store/cart.store";
import { buildWhatsAppCheckoutUrl } from "@/lib/whatsapp";
import { Portal } from "@/components/Portal";

function formatArs(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

export function CartDrawer() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"cart" | "checkout">("cart");

  // Form
  const [customerName, setCustomerName] = useState("");
  const [fulfillment, setFulfillment] = useState<"envio" | "retiro">("envio");
  const [address, setAddress] = useState("");
  const [when, setWhen] = useState("mañana");
  const [notes, setNotes] = useState("");

  // Cart store
  const items = useCart((s) => s.items);
  const inc = useCart((s) => s.inc);
  const dec = useCart((s) => s.dec);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const totalItems = useCart((s) => s.totalItems);
  const totalPriceArs = useCart((s) => s.totalPriceArs);

  const count = totalItems();
  const total = totalPriceArs();
  const isEmpty = items.length === 0;

  const canBuy =
    items.length > 0 &&
    customerName.trim().length > 0 &&
    (fulfillment === "retiro" || address.trim().length > 0);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // cada vez que abro el carrito, vuelvo al paso "cart"
  useEffect(() => {
    if (open) setStep("cart");
  }, [open]);

  function onBuy() {
    const url = buildWhatsAppCheckoutUrl({
      items,
      totalArs: total,
      form: {
        customerName: customerName.trim(),
        fulfillment,
        address: fulfillment === "envio" ? address.trim() : undefined,
        when: when.trim() || "a coordinar",
        notes: notes.trim() || undefined,
      },
    });

    window.open(url, "_blank", "noreferrer");

    // opcional: cerrar luego de comprar
    setOpen(false);

    // opcional: vaciar el carrito después de comprar
    // clear();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative rounded-full bg-card px-4 py-2 text-sm font-extrabold ring-1 ring-border hover:opacity-90"
      >
        Carrito
        {count > 0 ? (
          <span className="ml-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-2 text-xs font-extrabold text-primary-foreground">
            {count}
          </span>
        ) : null}
      </button>

      {open ? (
        <Portal>
          <div className="fixed inset-0 z-[9999]">
            {/* overlay CLARO, no apaga tanto */}
            <button
              className="absolute inset-0 bg-white/55 backdrop-blur-[2px]"
              onClick={() => setOpen(false)}
              aria-label="Cerrar carrito"
              type="button"
            />

            <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl ring-1 ring-black/10">
              {/* Header del drawer */}
              <div className="flex items-center justify-between border-b px-5 py-4">
                <div className="flex items-center gap-2">
                  <p className="text-lg font-extrabold">
                    {step === "cart" ? "Tu carrito" : "Finalizar pedido"}
                  </p>
                  {count > 0 ? (
                    <span className="rounded-full bg-primary/15 px-2 py-1 text-xs font-extrabold ring-1 ring-primary/25">
                      {count}
                    </span>
                  ) : null}
                </div>

                <button
                  className="rounded-full bg-card px-3 py-2 text-sm font-extrabold ring-1 ring-border hover:opacity-90"
                  onClick={() => setOpen(false)}
                  type="button"
                >
                  Cerrar
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-auto px-5 py-4">
                {step === "cart" ? (
                  <>
                    {isEmpty ? (
                      <div className="rounded-2xl bg-card p-4 text-sm text-muted-foreground ring-1 ring-border">
                        Todavía no agregaste productos.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {items.map(({ product, qty }) => (
                          <div
                            key={product.id}
                            className="rounded-2xl bg-card p-4 ring-1 ring-border"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="text-sm font-extrabold">
                                  {product.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {product.unitLabel ?? "unidad"} •{" "}
                                  {formatArs(product.priceArs)}
                                </p>
                              </div>
                              <button
                                className="text-xs font-bold text-muted-foreground hover:opacity-80"
                                onClick={() => remove(product.id)}
                                type="button"
                              >
                                Quitar
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  className="h-9 w-9 rounded-full bg-muted text-sm font-extrabold hover:opacity-90"
                                  onClick={() => dec(product.id)}
                                  type="button"
                                >
                                  −
                                </button>
                                <span className="min-w-8 text-center text-sm font-extrabold">
                                  {qty}
                                </span>
                                <button
                                  className="h-9 w-9 rounded-full bg-muted text-sm font-extrabold hover:opacity-90"
                                  onClick={() => inc(product.id)}
                                  type="button"
                                >
                                  +
                                </button>
                              </div>

                              <p className="text-sm font-extrabold">
                                {formatArs(qty * product.priceArs)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {/* Checkout */}
                    <div className="rounded-2xl bg-card p-4 ring-1 ring-border">
                      <p className="text-sm font-extrabold">Datos para el pedido</p>

                      <div className="mt-3 grid gap-3">
                        <label className="grid gap-1">
                          <span className="text-xs font-bold text-muted-foreground">
                            Nombre
                          </span>
                          <input
                            className="h-10 rounded-xl bg-background px-3 text-sm ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-primary/40"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="Ej: Silvia"
                          />
                        </label>

                        <div className="grid gap-1">
                          <span className="text-xs font-bold text-muted-foreground">
                            Modalidad
                          </span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setFulfillment("envio")}
                              className={`flex-1 rounded-full px-4 py-2 text-sm font-extrabold ring-1 ring-border hover:opacity-90 ${
                                fulfillment === "envio"
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-card"
                              }`}
                            >
                              Envío
                            </button>
                            <button
                              type="button"
                              onClick={() => setFulfillment("retiro")}
                              className={`flex-1 rounded-full px-4 py-2 text-sm font-extrabold ring-1 ring-border hover:opacity-90 ${
                                fulfillment === "retiro"
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-card"
                              }`}
                            >
                              Retiro
                            </button>
                          </div>
                        </div>

                        {fulfillment === "envio" ? (
                          <label className="grid gap-1">
                            <span className="text-xs font-bold text-muted-foreground">
                              Dirección
                            </span>
                            <input
                              className="h-10 rounded-xl bg-background px-3 text-sm ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-primary/40"
                              value={address}
                              onChange={(e) => setAddress(e.target.value)}
                              placeholder="Calle, número, piso/depto, localidad"
                            />
                          </label>
                        ) : null}

                        <label className="grid gap-1">
                          <span className="text-xs font-bold text-muted-foreground">
                            ¿Para cuándo?
                          </span>
                          <input
                            className="h-10 rounded-xl bg-background px-3 text-sm ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-primary/40"
                            value={when}
                            onChange={(e) => setWhen(e.target.value)}
                            placeholder="Ej: hoy / mañana / sábado 18hs"
                          />
                        </label>

                        <label className="grid gap-1">
                          <span className="text-xs font-bold text-muted-foreground">
                            Notas (opcional)
                          </span>
                          <textarea
                            className="min-h-[72px] rounded-xl bg-background p-3 text-sm ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-primary/40"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Ej: sin azúcar, alergias, timbre, etc."
                          />
                        </label>

                        {!canBuy ? (
                          <p className="text-xs text-muted-foreground">
                            Completá tu nombre
                            {fulfillment === "envio" ? " y la dirección" : ""} para
                            habilitar la compra.
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Footer fijo */}
              <div className="border-t px-5 py-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-muted-foreground">Total</p>
                  <p className="text-lg font-extrabold">{formatArs(total)}</p>
                </div>

                {step === "cart" ? (
                  <div className="mt-4 flex gap-3">
                    <button
                      className="flex-1 rounded-full bg-card px-4 py-3 text-sm font-extrabold ring-1 ring-border hover:opacity-90 disabled:opacity-50"
                      onClick={clear}
                      disabled={isEmpty}
                      type="button"
                    >
                      Vaciar
                    </button>

                    <button
                      className="flex-1 rounded-full bg-primary px-4 py-3 text-sm font-extrabold text-primary-foreground shadow hover:opacity-90 disabled:opacity-50"
                      disabled={isEmpty}
                      onClick={() => setStep("checkout")}
                      type="button"
                    >
                      Continuar
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 flex gap-3">
                    <button
                      className="flex-1 rounded-full bg-card px-4 py-3 text-sm font-extrabold ring-1 ring-border hover:opacity-90"
                      onClick={() => setStep("cart")}
                      type="button"
                    >
                      Volver
                    </button>

                    <button
                      className="flex-1 rounded-full bg-primary px-4 py-3 text-sm font-extrabold text-primary-foreground shadow hover:opacity-90 disabled:opacity-50"
                      disabled={!canBuy}
                      onClick={onBuy}
                      type="button"
                    >
                      Comprar por WhatsApp
                    </button>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </Portal>
      ) : null}
    </>
  );
}
