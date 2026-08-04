import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return <Link href="/" className={`logo ${light ? "light" : ""}`} aria-label="ZR Gold home"><span aria-hidden="true" className="logo-mark">✦</span><span><b>ZR</b> GOLD<small>PRECIOUS METALS</small></span></Link>;
}
