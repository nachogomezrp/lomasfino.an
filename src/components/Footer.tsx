export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-10 text-sm text-muted-foreground">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Lomas Fino. Todos los derechos reservados.</p>
          <p>
            Hecho con 💗 para vender cositas ricas.
          </p>
        </div>
      </div>
    </footer>
  );
}
