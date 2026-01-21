export type ProductCategory =
  | "Facturas"
  | "Tortas"
  | "Budines"
  | "Galletitas"
  | "Box merienda"
  | "Salado";

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: ProductCategory;
  priceArs: number;
  unitLabel?: string; // ej: "unidad", "docena", "porción", "box"
  isFeatured?: boolean;
  isAvailable?: boolean; // para pausar productos
  image?: {
    src: string; // /products/xxx.jpg (TODO)
    alt: string;
  };
};
