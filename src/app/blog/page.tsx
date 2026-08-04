import type { Metadata } from "next";
import { InnerHero,SectionHeading,BlogCard } from "@/components/content";
import { blogPosts } from "@/data/blog-posts";
export const metadata:Metadata={title:"Journal",description:"Educational articles from ZR Gold about gold purity, bullion, testing and jewellery care.",alternates:{canonical:"/blog"}};
export default function BlogPage(){return <><InnerHero eyebrow="The ZR Gold journal" title="Knowledge, Refined" description="Original educational guides that make precious-metal terminology and product considerations easier to understand." image="/images/editorial/hero.png"/><section className="section"><div className="container"><SectionHeading eyebrow="All articles" title="Learn at your own pace."/><div className="blog-grid">{blogPosts.map(p=><BlogCard post={p} key={p.slug}/>)}</div></div></section></>}
