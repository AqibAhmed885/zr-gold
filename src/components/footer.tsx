"use client";
import Link from "next/link";
import { LockKeyhole, ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/data/site-config";
import { useState } from "react";

const LinkList = ({ title, links }: { title: string; links: [string,string][] }) => <div className="footer-col"><h3>{title}</h3>{links.map(([label, href]) => <Link key={href + label} href={href}>{label}</Link>)}</div>;
export function Footer() {
  const [email, setEmail] = useState(""); const [done, setDone] = useState(false);
  return <footer className="footer"><div className="container footer-grid">
    <div className="footer-brand"><Logo light /><p>Gold, silver, jewellery, bullion and refining enquiries with clear, considered service.</p><address>{siteConfig.unit}<br/><a href={siteConfig.phoneHref}>{siteConfig.phone}</a><br/>{siteConfig.domain}<br/>{siteConfig.country}</address></div>
    <LinkList title="Shop" links={[["Gold Jewellery","/jewellery"],["Silver Jewellery","/shop?metal=silver"],["Rings","/jewellery/rings"],["Chains","/jewellery/chains"],["Necklaces","/jewellery/necklaces"],["Bracelets","/jewellery/bracelets"],["Gold Bullion","/bullion/gold-bars"],["Silver Bullion","/bullion/silver-bars"]]} />
    <LinkList title="Services" links={[["Cash for Gold","/cash-for-gold"],["Sell Your Gold","/sell-to-us"],["Gold Refining","/refining"],["Silver Refining","/refining"],["Custom Jewellery","/custom-jewellery"],["Product Enquiries","/contact"]]} />
    <LinkList title="Company" links={[["About","/about"],["Contact","/contact"],["FAQ","/faq"],["Blog","/blog"],["Privacy Policy","/privacy-policy"],["Terms & Conditions","/terms-and-conditions"]]} />
    <div className="footer-news"><h3>Notes from ZR Gold</h3><p>Receive educational articles and product updates when a newsletter service is connected.</p>{done ? <div className="success-small">Demo signup complete — nothing was transmitted.</div> : <form onSubmit={(e) => { e.preventDefault(); if (email) setDone(true); }}><label className="sr-only" htmlFor="footer-email">Email</label><div><input id="footer-email" type="email" required placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} /><button aria-label="Join newsletter"><ArrowRight /></button></div></form>}<div className="socials"><button aria-label="Instagram placeholder">IG</button><button aria-label="Facebook placeholder">FB</button><span>Social links pending</span></div><p className="secure"><LockKeyhole /> Secure-shopping interface · payment methods pending</p></div>
  </div><div className="footer-disclaimer container">Product prices, market information and availability may change without notice.</div><div className="footer-bottom"><div className="container"><span>© {new Date().getFullYear()} ZR Gold. All rights reserved. Prices in CAD.</span><div><Link href="/privacy-policy">Privacy</Link><Link href="/terms-and-conditions">Terms</Link><Link href="/cookie-policy">Cookies</Link><Link href="/accessibility">Accessibility</Link></div></div></div></footer>;
}
