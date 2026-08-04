import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blog-posts";
import { categories } from "@/data/categories";
import { siteConfig } from "@/data/site-config";
const staticRoutes=["","shop","jewellery","bullion","cash-for-gold","sell-to-us","refining","services","custom-jewellery","about","contact","faq","blog","cart","wishlist","privacy-policy","terms-and-conditions","shipping-policy","return-policy","refund-policy","cookie-policy","accessibility","disclaimer"];
export default function sitemap():MetadataRoute.Sitemap{const now=new Date();return [...staticRoutes.map(path=>({url:`${siteConfig.url}/${path}`,lastModified:now,changeFrequency:path==="shop"?"daily" as const:"monthly" as const,priority:path===""?1:.7})),...products.map(p=>({url:`${siteConfig.url}/products/${p.slug}`,lastModified:now,changeFrequency:"weekly" as const,priority:.7})),...blogPosts.map(p=>({url:`${siteConfig.url}/blog/${p.slug}`,lastModified:new Date(p.date),changeFrequency:"monthly" as const,priority:.6})),...categories.map(c=>({url:`${siteConfig.url}/${c.group}/${c.slug}`,lastModified:now,changeFrequency:"weekly" as const,priority:.7})),...categories.map(c=>({url:`${siteConfig.url}/shop/${c.slug}`,lastModified:now,changeFrequency:"weekly" as const,priority:.6}))]}
