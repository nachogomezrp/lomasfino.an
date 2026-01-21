const PHONE = "54911XXXXXXXXX"; // TODO: reemplazar

export function WhatsAppButton() {
  const text = encodeURIComponent(
    "Hola! Quiero hacer un pedido 🙂 ¿Me pasás el catálogo o me ayudás con una recomendación?"
  );

  return (
    <a
      href={`https://wa.me/${PHONE}?text=${text}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-lg hover:opacity-90"
      aria-label="Contactar por WhatsApp"
    >
      <span className="h-2 w-2 rounded-full bg-white/90" />
      WhatsApp
    </a>
  );
}
