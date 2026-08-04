import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { categories } from "@/data/categories";
import { InnerHero } from "@/components/content";
import { ShopClient } from "@/components/shop-client";
export function generateStaticParams(){return categories.map(c=>({category:c.slug}))}
export async function generateMetadata({params}:{params:Promise<{category:string}>}):Promise<Metadata>{const {category}=await params;const item=categories.find(c=>c.slug===category);return item?{title:item.name,description:item.description,alternates:{canonical:`/shop/${item.slug}`}}:{}}
export default async function CategoryShopPage({params}:{params:Promise<{category:string}>}){const {category}=await params;const item=categories.find(c=>c.slug===category);if(!item)notFound();return <><InnerHero eyebrow="Shop category" title={item.name} description={item.description} image={item.image}/><section className="section"><div className="container"><Suspense><ShopClient fixedCategory={item.slug}/></Suspense></div></section></>}
