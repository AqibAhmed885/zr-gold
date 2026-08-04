import type { Category } from "@/types/content";

export const categories: Category[] = [
  ["Gold Bars", "gold-bars", "bullion", "Fine-gold formats in a range of practical weights."],
  ["Gold Coins", "gold-coins", "bullion", "Recognizable gold formats for considered enquiries."],
  ["Silver Bars", "silver-bars", "bullion", "Silver bullion from compact to substantial formats."],
  ["Silver Coins", "silver-coins", "bullion", "Single coins and selected sets in fine silver."],
  ["Rings", "rings", "jewellery", "Classic bands and expressive gold ring profiles."],
  ["Chains", "chains", "jewellery", "Polished rope, curb and link-inspired chains."],
  ["Necklaces", "necklaces", "jewellery", "Refined jewellery for everyday or occasion wear."],
  ["Bracelets", "bracelets", "jewellery", "Gold and sterling silver wristwear."],
  ["Earrings", "earrings", "jewellery", "Hoops and studs with clean contemporary lines."],
  ["Bangles", "bangles", "jewellery", "Structured gold silhouettes with a timeless finish."],
  ["Pendants", "pendants", "jewellery", "Versatile gold pendants ready for a chosen chain."],
  ["Men’s Jewellery", "mens", "jewellery", "Strong, understated jewellery proportions."],
  ["Women’s Jewellery", "womens", "jewellery", "Modern gold and silver pieces with polish."],
].map(([name, slug, group, description]) => ({ name, slug, group, description, image: group === "bullion" ? "/images/editorial/bullion.png" : "/images/editorial/jewellery.png" })) as Category[];
