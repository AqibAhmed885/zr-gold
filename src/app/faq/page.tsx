import type { Metadata } from "next";
import { InnerHero } from "@/components/content";
import { FAQAccordion } from "@/components/faq-accordion";
import { faqs,faqCategories } from "@/data/faqs";
import { JsonLd } from "@/components/json-ld";
export const metadata:Metadata={title:"Frequently Asked Questions",description:"Answers about buying, selling, jewellery, bullion, refining, orders, shipping and privacy.",alternates:{canonical:"/faq"}};
export default function FAQPage(){return <><JsonLd data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(f=>({"@type":"Question",name:f.question,acceptedAnswer:{"@type":"Answer",text:f.answer}}))}}/><InnerHero eyebrow="Knowledge centre" title="Frequently Asked Questions" description="Search clear, practical answers about products, pricing, assessments, refining and this enquiry-only website."/><section className="section"><div className="narrow"><FAQAccordion items={faqs} categories={faqCategories} searchable/></div></section></>}
