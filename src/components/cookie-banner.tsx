"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
export function CookieBanner() { const [show, setShow] = useState(false); useEffect(() => {
  // Hydrate the preference from browser storage after the server render.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  setShow(!localStorage.getItem("zr-cookie-choice"));
}, []); if (!show) return null; const choose = (choice: string) => { localStorage.setItem("zr-cookie-choice", choice); setShow(false); }; return <div className="cookie" role="dialog" aria-label="Cookie notice"><div><b>Your privacy, clearly explained.</b><p>This demo uses essential browser storage for cart, wishlist and preferences. <Link href="/cookie-policy">Cookie policy</Link></p></div><div><button className="button outline" onClick={() => choose("essential")}>Essential only</button><button className="button gold" onClick={() => choose("accepted")}>Accept</button></div></div>; }
