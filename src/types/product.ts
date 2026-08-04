export type Product = {
  id: string; name: string; slug: string; sku: string; category: string; productType: string;
  shortDescription: string; description: string; metal: string; purity?: string; weight?: number;
  weightUnit?: string; dimensions?: string; size?: string; condition: string; brand?: string; mint?: string;
  countryOfOrigin?: string; regularPrice: number; salePrice?: number; currency: "CAD"; stock: number;
  featured: boolean; newArrival: boolean; images: string[];
  specifications: { label: string; value: string }[]; tags: string[]; seoTitle: string; seoDescription: string;
};
