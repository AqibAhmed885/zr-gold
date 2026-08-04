"use client";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useMemo, useState } from "react";
import type { FAQ } from "@/types/content";

export function FAQAccordion({ items, searchable = false, categories = [] }: { items: FAQ[]; searchable?: boolean; categories?: string[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null); const [query, setQuery] = useState(""); const [category, setCategory] = useState("All");
  const filtered = useMemo(() => items.filter((item) => (category === "All" || item.category === category) && `${item.question} ${item.answer}`.toLowerCase().includes(query.toLowerCase())), [items, query, category]);
  return <div>{searchable && <><input className="faq-search" type="search" placeholder="Search questions" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search frequently asked questions"/><div className="faq-tools"><button className={category === "All" ? "active" : ""} onClick={() => setCategory("All")}>All</button>{categories.map((name) => <button className={category === name ? "active" : ""} onClick={() => setCategory(name)} key={name}>{name}</button>)}</div></>}<div className="faq-list">{filtered.map((item) => <div className="faq-item" key={item.id}><h3><button onClick={() => setOpen(open === item.id ? null : item.id)} aria-expanded={open === item.id} aria-controls={`${item.id}-answer`}><span>{item.question}</span>{open === item.id ? <ChevronUp/> : <ChevronDown/>}</button></h3>{open === item.id && <div id={`${item.id}-answer`} className="faq-answer"><p>{item.answer}</p></div>}</div>)}{!filtered.length && <div className="empty-state">No matching questions found.</div>}</div></div>;
}
