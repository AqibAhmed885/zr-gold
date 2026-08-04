import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Store } from "lucide-react";
import type { Category } from "@/types/content";
import type { BlogPost } from "@/types/content";

export function Breadcrumbs({ items, dark = false }: { items: { label: string; href?: string }[]; dark?: boolean }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb" style={dark ? { color: "#bbb" } : undefined}><Link href="/">Home</Link>{items.map((item, i) => <span key={`${item.label}-${i}`}>/ {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}</span>)}</nav>;
}
export function SectionHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description?: string; action?: { label: string; href: string } }) {
  return <div className="section-head"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description && <p>{description}</p>}</div>{action && <Link className="text-link" href={action.href}>{action.label}<ArrowRight size={16}/></Link>}</div>;
}
export function InnerHero({ eyebrow, title, description, image, children }: { eyebrow?: string; title: string; description: string; image?: string; children?: React.ReactNode }) {
  return <section className={`inner-hero ${image ? "with-image" : ""}`}>{image && <div className="bg"><Image src={image} alt="" fill priority sizes="100vw" /></div>}<div className="container"><Breadcrumbs dark items={[{ label: title }]} />{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1><p>{description}</p>{children}</div></section>;
}
export function CategoryCard({ category, base }: { category: Category; base?: string }) {
  const href = base ? `/${base}/${category.slug}` : `/${category.group}/${category.slug}`;
  return <Link className="category-card" href={href}><Image src={category.image} alt={`${category.name} collection`} fill sizes="(max-width:560px) 50vw, (max-width:900px) 33vw, 20vw" /><div className="category-card-content"><h3>{category.name}</h3><p>{category.description}</p><span>Explore <ArrowRight size={14}/></span></div></Link>;
}
export function BlogCard({ post }: { post: BlogPost }) { return <article className="blog-card"><Link href={`/blog/${post.slug}`} className="blog-image"><Image src={post.image} alt={`${post.title} article illustration`} fill sizes="(max-width:850px) 100vw, 33vw" /></Link><div className="blog-content"><small>{post.category} · {post.readingTime}</small><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.excerpt}</p><Link className="text-link" href={`/blog/${post.slug}`}>Read article <ArrowRight size={15}/></Link></div></article>; }
export function StorefrontPlaceholder() { return <div className="storefront-placeholder" role="img" aria-label="Storefront photograph placeholder"><div><Store /><h3>ZR Gold storefront photograph</h3><p>Verified image required before launch</p><small>Replace with public/images/storefront/zr-gold-storefront.jpg. Intended alt text: “ZR Gold storefront entrance displaying cash for gold and gold and silver refining services.”</small></div></div>; }
