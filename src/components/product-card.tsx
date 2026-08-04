"use client";
import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingBag, X } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import { productPrice } from "@/data/products";
import { useStore } from "@/contexts/store-context";

export const formatPrice = (value: number) => new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(value) + " CAD";
export function PriceDisplay({ product }: { product: Product }) { return <div className="price"><small>Sample price</small>{formatPrice(productPrice(product))}{product.salePrice && <del>{formatPrice(product.regularPrice)}</del>}</div>; }

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [quick, setQuick] = useState(false);
  useEffect(() => { const close = (e: KeyboardEvent) => e.key === "Escape" && setQuick(false); document.addEventListener("keydown", close); return () => document.removeEventListener("keydown", close); }, []);
  const meta = [product.metal, product.purity, product.weight ? `${product.weight} ${product.weightUnit}` : product.size].filter(Boolean).join(" · ");
  return <><motion.article className="product-card" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.35 }}>
    <div className="product-media"><Image src={product.images[0]} alt={product.name} fill sizes="(max-width:560px) 50vw, (max-width:850px) 33vw, 25vw" />
      <div className="badges">{product.salePrice && <span className="badge gold">Sale</span>}{product.newArrival && <span className="badge">New</span>}</div>
      <button className={`icon-button wishlist-float ${isWishlisted(product.id) ? "active" : ""}`} onClick={() => toggleWishlist(product)} aria-label={`${isWishlisted(product.id) ? "Remove" : "Add"} ${product.name} ${isWishlisted(product.id) ? "from" : "to"} wishlist`}><Heart fill={isWishlisted(product.id) ? "currentColor" : "none"}/></button>
      <button className="button dark quick" onClick={() => setQuick(true)}><Eye size={16}/> Quick view</button>
    </div><div className="product-info"><span className="category">{product.category}</span><h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3><div className="meta">{meta}</div><PriceDisplay product={product}/><div className={`stock ${product.stock ? "" : "out"}`}>{product.stock ? "Available for enquiry" : "Availability on request"}</div><div className="card-actions"><button className="button dark" onClick={() => addToCart(product)}><ShoppingBag size={15}/> Add to cart</button><button className="quick-view-button" onClick={() => setQuick(true)} aria-label={`Quick view ${product.name}`}><Eye size={18}/></button></div></div>
  </motion.article>{quick && <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setQuick(false)}><div className="quick-dialog" role="dialog" aria-modal="true" aria-label={`Quick view ${product.name}`}><div className="quick-image"><Image src={product.images[0]} alt={product.name} fill sizes="500px" /></div><div className="quick-content"><button className="icon-button close" onClick={() => setQuick(false)} aria-label="Close quick view"><X/></button><p className="eyebrow">{product.category}</p><h2>{product.name}</h2><p>{product.shortDescription}</p><p>{meta}</p><PriceDisplay product={product}/><button className="button gold full" onClick={() => { addToCart(product); setQuick(false); }}><ShoppingBag size={17}/> Add to cart</button><Link className="button outline full" href={`/products/${product.slug}`}>View full details</Link></div></div></div>}</>;
}
export function ProductGrid({ items }: { items: Product[] }) { return <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product}/>)}</div>; }
