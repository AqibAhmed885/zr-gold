import type { Product } from "@/types/product";

type Seed = [string, string, string, string, number, number?, string?];
const seeds: Seed[] = [
  ["1 g Fine Gold Bar", "gold-bars", "Bullion", "Gold", 149, 1, "999.9"],
  ["5 g Fine Gold Bar", "gold-bars", "Bullion", "Gold", 619, 5, "999.9"],
  ["10 g Fine Gold Bar", "gold-bars", "Bullion", "Gold", 1195, 10, "999.9"],
  ["1 oz Fine Gold Bar", "gold-bars", "Bullion", "Gold", 3895, 1, "999.9"],
  ["50 g Fine Gold Bar", "gold-bars", "Bullion", "Gold", 5990, 50, "999.9"],
  ["100 g Fine Gold Bar", "gold-bars", "Bullion", "Gold", 11850, 100, "999.9"],
  ["1 oz Gold Investment Coin", "gold-coins", "Bullion", "Gold", 3995, 1, "999.9"],
  ["1 oz Fine Silver Bar", "silver-bars", "Bullion", "Silver", 69, 1, "999.9"],
  ["10 oz Fine Silver Bar", "silver-bars", "Bullion", "Silver", 625, 10, "999.9"],
  ["100 oz Fine Silver Bar", "silver-bars", "Bullion", "Silver", 5990, 100, "999.9"],
  ["1 oz Silver Investment Coin", "silver-coins", "Bullion", "Silver", 75, 1, "999.9"],
  ["10 oz Silver Investment Coin Set", "silver-coins", "Bullion", "Silver", 715, 10, "999.9"],
  ["Classic 10K Gold Band", "rings", "Jewellery", "Gold", 525, undefined, "10K"],
  ["Polished 14K Gold Ring", "rings", "Jewellery", "Gold", 895, undefined, "14K"],
  ["Gold Signet Ring", "rings", "Jewellery", "Gold", 1240, undefined, "14K"],
  ["Rope-Style Gold Chain", "chains", "Jewellery", "Gold", 1680, undefined, "14K"],
  ["Curb-Style Gold Chain", "chains", "Jewellery", "Gold", 2150, undefined, "10K"],
  ["Fine Gold Pendant", "pendants", "Jewellery", "Gold", 745, undefined, "14K"],
  ["Gold Hoop Earrings", "earrings", "Jewellery", "Gold", 640, undefined, "14K"],
  ["Minimal Gold Stud Earrings", "earrings", "Jewellery", "Gold", 390, undefined, "10K"],
  ["Gold Link Bracelet", "bracelets", "Jewellery", "Gold", 1450, undefined, "14K"],
  ["Gold Bangle", "bangles", "Jewellery", "Gold", 1090, undefined, "14K"],
  ["Sterling Silver Necklace", "necklaces", "Jewellery", "Silver", 285, undefined, "925"],
  ["Sterling Silver Bracelet", "bracelets", "Jewellery", "Silver", 225, undefined, "925"],
];

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const products: Product[] = seeds.map(([name, category, type, metal, price, weight, purity], index) => {
  const slug = slugify(name);
  const isBullion = type === "Bullion";
  const size = isBullion ? undefined : index % 3 === 0 ? "Available in selected sizes" : "One size";
  return {
    id: `ZR-${String(index + 1).padStart(3, "0")}`,
    name, slug, sku: `ZR-${type === "Bullion" ? "BL" : "JW"}-${String(index + 1).padStart(3, "0")}`,
    category, productType: type,
    shortDescription: isBullion ? `A carefully presented ${metal.toLowerCase()} format for product enquiries.` : `A refined ${name.toLowerCase()} with a polished, versatile finish.`,
    description: isBullion
      ? `This demo ${name.toLowerCase()} listing outlines the format, indicative purity and sample pricing. Final specifications, premium, condition and availability must be confirmed with ZR Gold.`
      : `Designed with clean proportions and an easy-to-wear finish, this ${name.toLowerCase()} is presented as a sample ZR Gold product. Contact us to confirm dimensions, sizing, condition and availability.`,
    metal, purity, weight, weightUnit: weight ? (name.includes("oz") ? "troy oz" : "g") : undefined,
    size, condition: "New", regularPrice: price, salePrice: index % 8 === 3 ? Math.round(price * 0.92) : undefined,
    currency: "CAD", stock: index % 9 === 0 ? 0 : 4 + (index % 7), featured: index < 8 || index > 19,
    newArrival: index % 4 === 0, images: ["/images/products/catalogue.png", isBullion ? "/images/editorial/bullion.png" : "/images/editorial/jewellery.png"],
    specifications: [
      { label: "Metal", value: metal }, { label: "Purity", value: purity ?? "Confirm on enquiry" },
      { label: "Weight / size", value: weight ? `${weight} ${name.includes("oz") ? "troy oz" : "g"}` : size ?? "Confirm on enquiry" },
      { label: "Condition", value: "New" },
    ],
    tags: [metal.toLowerCase(), category, purity?.toLowerCase() ?? "jewellery", type.toLowerCase(), "zr gold"],
    seoTitle: `${name} | ZR Gold`, seoDescription: `Explore the ${name} demo listing. Contact ZR Gold to confirm sample price, specifications and availability.`,
  };
});

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
export const productPrice = (product: Product) => product.salePrice ?? product.regularPrice;
