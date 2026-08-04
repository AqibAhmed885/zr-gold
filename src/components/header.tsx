"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Heart, Menu, Phone, Search, ShoppingBag, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site-config";
import { useStore } from "@/contexts/store-context";

const nav = [
  ["Home", "/"], ["Shop", "/shop"], ["Jewellery", "/jewellery"], ["Bullion", "/bullion"],
  ["Cash for Gold", "/cash-for-gold"], ["Refining", "/refining"], ["Services", "/services"], ["About", "/about"], ["Contact", "/contact"],
];
const jewellery = [["Rings","rings"],["Chains","chains"],["Necklaces","necklaces"],["Bracelets","bracelets"],["Earrings","earrings"],["Bangles","bangles"],["Pendants","pendants"],["Men’s Jewellery","mens"],["Women’s Jewellery","womens"]];
const bullion = [["Gold Bars","gold-bars"],["Gold Coins","gold-coins"],["Silver Bars","silver-bars"],["Silver Coins","silver-coins"]];

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { const timer = setTimeout(() => setDebounced(query), 180); return () => clearTimeout(timer); }, [query]);
  useEffect(() => { if (open) { setTimeout(() => inputRef.current?.focus(), 30); document.body.style.overflow = "hidden"; } else document.body.style.overflow = ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  useEffect(() => { const close = (event: KeyboardEvent) => event.key === "Escape" && onClose(); document.addEventListener("keydown", close); return () => document.removeEventListener("keydown", close); }, [onClose]);
  const results = useMemo(() => {
    const term = debounced.trim().toLowerCase();
    if (!term) return products.slice(0, 5);
    return products.filter((product) => [product.name, product.category, product.sku, product.metal, product.purity, product.weight, ...product.tags].join(" ").toLowerCase().includes(term)).slice(0, 7);
  }, [debounced]);
  const remember = () => { if (query.trim()) { const current = JSON.parse(localStorage.getItem("zr-searches") || "[]"); localStorage.setItem("zr-searches", JSON.stringify([query.trim(), ...current.filter((v: string) => v !== query.trim())].slice(0, 5))); } onClose(); };
  if (!open) return null;
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <div className="search-modal" role="dialog" aria-modal="true" aria-label="Search products">
      <button className="icon-button close" onClick={onClose} aria-label="Close search"><X /></button>
      <p className="eyebrow">Product search</p><h2>What are you looking for?</h2>
      <div className="search-input"><Search aria-hidden="true" /><input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Name, category, metal, purity or SKU" aria-label="Search products" /></div>
      <div className="search-results" role="listbox">
        {results.length ? results.map((product) => <Link key={product.id} href={`/products/${product.slug}`} onClick={remember}><span><small>{product.category} · {product.sku}</small>{product.name}</span><ArrowUpRight /></Link>) : <div className="empty-mini">No matching products. Try a metal, category or SKU.</div>}
      </div>
      <Link className="text-link" href={`/shop${query ? `?q=${encodeURIComponent(query)}` : ""}`} onClick={remember}>View all shop results <ArrowUpRight size={16} /></Link>
    </div>
  </div>;
}

export function Header() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const { cartCount, wishlistCount } = useStore();
  useEffect(() => { const close = (event: KeyboardEvent) => event.key === "Escape" && setMenu(false); document.addEventListener("keydown", close); return () => document.removeEventListener("keydown", close); }, []);
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="announcement"><span>Gold, silver and jewellery services in Canada</span><a href={siteConfig.phoneHref}>Call {siteConfig.phone}</a><span>Buy, sell and refine with confidence</span></div>
    <header className="site-header">
      <div className="header-main container">
        <button className="icon-button mobile-only" onClick={() => setMenu(true)} aria-label="Open navigation"><Menu /></button>
        <Logo />
        <button className="header-search" onClick={() => setSearch(true)}><Search /><span>Search by product, metal, purity or SKU</span><kbd>⌘ K</kbd></button>
        <div className="header-actions">
          <a href={siteConfig.phoneHref} className="icon-button desktop-phone" aria-label={`Call ${siteConfig.phone}`}><Phone /></a>
          <button className="icon-button mobile-search" onClick={() => setSearch(true)} aria-label="Search"><Search /></button>
          <Link href="/wishlist" className="icon-button count-button" aria-label={`Wishlist with ${wishlistCount} items`}><Heart /><span>{wishlistCount}</span></Link>
          <Link href="/cart" className="icon-button count-button" aria-label={`Cart with ${cartCount} items`}><ShoppingBag /><span>{cartCount}</span></Link>
        </div>
      </div>
      <nav className="desktop-nav" aria-label="Primary navigation"><div className="container">
        {nav.map(([label, href]) => <div className="nav-item" key={href}><Link href={href}>{label}{["Jewellery","Bullion","Services"].includes(label) && <ChevronDown size={14} />}</Link>
          {label === "Jewellery" && <div className="mega-menu"><p>Explore jewellery</p>{jewellery.map(([name, slug]) => <Link key={slug} href={`/jewellery/${slug}`}>{name}</Link>)}</div>}
          {label === "Bullion" && <div className="mega-menu compact"><p>Explore bullion</p>{bullion.map(([name, slug]) => <Link key={slug} href={`/bullion/${slug}`}>{name}</Link>)}</div>}
          {label === "Services" && <div className="mega-menu compact"><p>Our services</p><Link href="/cash-for-gold">Cash for Gold</Link><Link href="/refining">Gold Refining</Link><Link href="/refining">Silver Refining</Link><Link href="/custom-jewellery">Custom Jewellery</Link><Link href="/contact">Precious-Metal Consultation</Link></div>}
        </div>)}
      </div></nav>
    </header>
    <div className={`mobile-drawer ${menu ? "open" : ""}`} aria-hidden={!menu}><div className="drawer-panel" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div className="drawer-head"><Logo /><button className="icon-button" onClick={() => setMenu(false)} aria-label="Close navigation"><X /></button></div>
      <nav>{nav.map(([label, href]) => {
        const children = label === "Jewellery" ? jewellery.map(([n,s]) => [n,`/jewellery/${s}`]) : label === "Bullion" ? bullion.map(([n,s]) => [n,`/bullion/${s}`]) : [];
        return children.length ? <div className="mobile-group" key={href}><button onClick={() => setExpanded(expanded === label ? null : label)} aria-expanded={expanded === label}>{label}<ChevronDown /></button>{expanded === label && <div>{children.map(([n,h]) => <Link key={h} href={h} onClick={() => setMenu(false)}>{n}</Link>)}</div>}</div> : <Link key={href} href={href} onClick={() => setMenu(false)}>{label}</Link>;
      })}</nav><a className="button gold" href={siteConfig.phoneHref}><Phone size={17} /> Call ZR Gold</a>
    </div></div>
    <SearchDialog open={search} onClose={() => setSearch(false)} />
  </>;
}
