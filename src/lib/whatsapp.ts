import type { CartItem } from "@/store/cart.store";
import { SHOP } from "@/config/shop";

function formatArs(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

export type CheckoutForm = {
  customerName: string;
  fulfillment: "envio" | "retiro";
  address?: string; // requerido si envio
  when: string; // "hoy", "mañana", fecha, etc.
  notes?: string;
};

export function buildWhatsAppCheckoutUrl(args: {
  items: CartItem[];
  totalArs: number;
  form: CheckoutForm;
}) {
  const { items, totalArs, form } = args;

  const lines: string[] = [];
  lines.push(`Hola! Quiero hacer un pedido en ${SHOP.name} 😊`);
  lines.push("");
  lines.push("🧾 Pedido:");

  for (const { product, qty } of items) {
    const unit = product.unitLabel ? ` (${product.unitLabel})` : "";
    lines.push(
      `- ${qty} x ${product.name}${unit} — ${formatArs(qty * product.priceArs)}`
    );
  }

  lines.push("");
  lines.push(`💰 Total: ${formatArs(totalArs)}`);
  lines.push("");
  lines.push(`👤 Nombre: ${form.customerName}`);
  lines.push(`📦 Modalidad: ${form.fulfillment === "envio" ? "Envío" : "Retiro"}`);
  lines.push(`🗓️ Para: ${form.when}`);

  if (form.fulfillment === "envio") {
    lines.push(`📍 Dirección: ${form.address?.trim() || "-"}`);
  }

  if (form.notes?.trim()) {
    lines.push(`📝 Notas: ${form.notes.trim()}`);
  }

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${SHOP.whatsappPhone}?text=${text}`;
}
