import { Gem, HandCoins, Scale, Sparkles, PackageSearch, BriefcaseBusiness, CircleDollarSign, ShieldCheck, WandSparkles, Coins } from "lucide-react";

export const services = [
  { name: "Cash for Gold", description: "Request an evaluation for eligible gold, silver and jewellery.", audience: "Individuals", href: "/cash-for-gold", icon: HandCoins },
  { name: "Sell Gold and Silver", description: "A guided process for presenting precious-metal items.", audience: "Individuals", href: "/sell-to-us", icon: Scale },
  { name: "Gold Bullion", description: "Explore gold bars and coins with clear specifications.", audience: "Collectors and buyers", href: "/bullion/gold-bars", icon: CircleDollarSign },
  { name: "Silver Bullion", description: "Review fine-silver bars, coins and sample pricing.", audience: "Collectors and buyers", href: "/bullion/silver-bars", icon: Coins },
  { name: "Gold Refining", description: "Enquiries for eligible jewellery scrap and gold material.", audience: "Individuals and businesses", href: "/refining", icon: Sparkles },
  { name: "Silver Refining", description: "Initial guidance for selected silver material.", audience: "Individuals and businesses", href: "/refining", icon: ShieldCheck },
  { name: "Jewellery Assessment", description: "Professional review of eligible jewellery items.", audience: "Individuals", href: "/cash-for-gold", icon: Gem },
  { name: "Custom Jewellery", description: "Discuss metal, style, stone and size preferences.", audience: "Individuals", href: "/custom-jewellery", icon: WandSparkles },
  { name: "Product Sourcing", description: "Tell us about a bullion or jewellery product you seek.", audience: "Buyers", href: "/contact", icon: PackageSearch },
  { name: "Business and Trade Enquiries", description: "Start a conversation about suitable trade requirements.", audience: "Businesses", href: "/contact", icon: BriefcaseBusiness },
];
