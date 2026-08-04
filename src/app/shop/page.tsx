import type { Metadata } from "next";
import { Suspense } from "react";
import { InnerHero, SectionHeading, CategoryCard } from "@/components/content";
import { ShopClient } from "@/components/shop-client";
import { categories } from "@/data/categories";
export const metadata: Metadata = { title:"Shop",description:"Explore sample ZR Gold jewellery and bullion listings in CAD.",alternates:{canonical:"/shop"} };
export default function ShopPage(){return <><InnerHero eyebrow="Jewellery & bullion" title="The ZR Gold Shop" description="Explore a curated demo collection with clear specifications and sample Canadian-dollar pricing. Final price and availability are confirmed by enquiry." image="/images/editorial/hero.png"/><section className="section"><div className="container"><Suspense fallback={<div className="loading-grid">{Array.from({length:8},(_,i)=><div className="skeleton" key={i}/>)}</div>}><ShopClient/></Suspense></div></section><section className="section ivory"><div className="container"><SectionHeading eyebrow="Continue exploring" title="Related categories"/><div className="category-grid">{categories.slice(0,5).map(c=><CategoryCard category={c} key={c.slug}/>)}</div></div></section></>}
